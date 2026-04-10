import { withRetry, withCircuitBreaker } from '@/src/utils/withRetry';

jest.useFakeTimers();

const mockWarn = jest.fn();
jest.mock('@/src/utils/logger', () => ({
  logger: { warn: (...args: unknown[]) => mockWarn(...args) },
}));

describe('withRetry', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(Math, 'random').mockReturnValue(0.999); // deterministic jitter ≈ 499
  });

  afterEach(() => {
    jest.spyOn(Math, 'random').mockRestore();
  });

  it('calls fn once when it succeeds immediately', async () => {
    const fn = jest.fn().mockResolvedValue(undefined);
    await withRetry(fn, 'test-op');
    expect(fn).toHaveBeenCalledTimes(1);
    expect(mockWarn).not.toHaveBeenCalled();
  });

  it('retries on failure and succeeds on second attempt', async () => {
    const fn = jest.fn().mockRejectedValueOnce(new Error('fail')).mockResolvedValue(undefined);

    const promise = withRetry(fn, 'test-op');

    // Attempt 0 delay: 1000 * 2^0 + jitter(0-500) → max 1500ms
    await jest.advanceTimersByTimeAsync(1500);
    await promise;

    expect(fn).toHaveBeenCalledTimes(2);
    expect(mockWarn).not.toHaveBeenCalled();
  });

  it('retries up to the specified number and logs warning on final failure', async () => {
    const error = new Error('persistent failure');
    const fn = jest.fn(() => Promise.reject(error));

    const promise = withRetry(fn, 'sync-op', 2).catch((e: Error) => e);

    // Attempt 0 delay: max 1500ms, attempt 1 delay: max 2500ms
    await jest.advanceTimersByTimeAsync(1500);
    await jest.advanceTimersByTimeAsync(2500);
    const result = await promise;

    expect(result).toBe(error);
    expect(fn).toHaveBeenCalledTimes(3); // initial + 2 retries
    expect(mockWarn).toHaveBeenCalledWith('sync-op failed after 3 attempts', error);
  });

  it('respects custom retry count', async () => {
    const fn = jest.fn(() => Promise.reject(new Error('fail')));

    const promise = withRetry(fn, 'op', 0).catch((e: Error) => e);
    const result = await promise;

    expect(result).toBeInstanceOf(Error);
    expect(fn).toHaveBeenCalledTimes(1); // 0 retries = 1 attempt
    expect(mockWarn).toHaveBeenCalledTimes(1);
  });

  it('uses exponential backoff with jitter timing', async () => {
    // Force jitter to be near-max (~499ms) for predictable timing
    jest.spyOn(Math, 'random').mockReturnValue(0.999);

    const fn = jest
      .fn()
      .mockRejectedValueOnce(new Error('fail'))
      .mockRejectedValueOnce(new Error('fail'))
      .mockResolvedValue(undefined);

    const promise = withRetry(fn, 'op', 2);

    // First attempt fires immediately
    expect(fn).toHaveBeenCalledTimes(1);

    // First backoff: 1000 * 2^0 + ~499 ≈ 1499ms
    // Advance 1498ms — should NOT have retried yet
    await jest.advanceTimersByTimeAsync(1498);
    expect(fn).toHaveBeenCalledTimes(1);

    // Advance 2 more ms — now at 1500, should trigger second attempt
    await jest.advanceTimersByTimeAsync(2);
    expect(fn).toHaveBeenCalledTimes(2);

    // Second backoff: 1000 * 2^1 + ~499 ≈ 2499ms
    await jest.advanceTimersByTimeAsync(2500);
    expect(fn).toHaveBeenCalledTimes(3);

    await promise;
    expect(mockWarn).not.toHaveBeenCalled();
  });

  it('defaults to 2 retries when not specified', async () => {
    const fn = jest.fn(() => Promise.reject(new Error('fail')));

    const promise = withRetry(fn, 'default-retries').catch((e: Error) => e);
    // Attempt 0 delay: max 1500ms, attempt 1 delay: max 2500ms
    await jest.advanceTimersByTimeAsync(1500);
    await jest.advanceTimersByTimeAsync(2500);
    const error = await promise;

    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toBe('fail');
    expect(fn).toHaveBeenCalledTimes(3); // 1 + 2 retries
  });

  it('caps delay at MAX_DELAY (10000ms)', async () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.999);

    const fn = jest
      .fn()
      .mockRejectedValueOnce(new Error('fail'))
      .mockRejectedValueOnce(new Error('fail'))
      .mockRejectedValueOnce(new Error('fail'))
      .mockRejectedValueOnce(new Error('fail'))
      .mockResolvedValue(undefined);

    // retries=4, attempt 3 would be 1000*2^3+499=8499, attempt 4 would be 1000*2^4+499=16499 → capped at 10000
    const promise = withRetry(fn, 'op', 4);

    // advance through all delays with enough margin
    await jest.advanceTimersByTimeAsync(1500); // attempt 0 delay
    await jest.advanceTimersByTimeAsync(2500); // attempt 1 delay
    await jest.advanceTimersByTimeAsync(4500); // attempt 2 delay
    await jest.advanceTimersByTimeAsync(10000); // attempt 3 delay (capped)
    await promise;

    expect(fn).toHaveBeenCalledTimes(5);
    expect(mockWarn).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// Circuit Breaker tests
// ---------------------------------------------------------------------------

describe('withCircuitBreaker', () => {
  // Each test uses a unique circuit key to avoid cross-contamination
  let keyCounter = 0;
  const uniqueKey = () => `cb-test-${++keyCounter}-${Date.now()}`;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useRealTimers();
  });

  afterEach(() => {
    jest.useFakeTimers();
  });

  it('CLOSED state: executes fn normally and returns result', async () => {
    const key = uniqueKey();
    const result = await withCircuitBreaker(key, () => Promise.resolve(42));
    expect(result).toBe(42);
  });

  it('CLOSED state: propagates errors without opening circuit below threshold', async () => {
    const key = uniqueKey();

    for (let i = 0; i < 4; i++) {
      await expect(
        withCircuitBreaker(key, () => Promise.reject(new Error('fail'))),
      ).rejects.toThrow('fail');
    }

    // 4 failures is below FAILURE_THRESHOLD (5), circuit still CLOSED — next call should go through
    const result = await withCircuitBreaker(key, () => Promise.resolve('ok'));
    expect(result).toBe('ok');
  });

  it('transitions to OPEN after 5 consecutive failures', async () => {
    const key = uniqueKey();

    // Cause 5 consecutive failures
    for (let i = 0; i < 5; i++) {
      await expect(
        withCircuitBreaker(key, () => Promise.reject(new Error('fail'))),
      ).rejects.toThrow('fail');
    }

    // 6th call should be rejected immediately by the open circuit
    await expect(withCircuitBreaker(key, () => Promise.resolve('should not run'))).rejects.toThrow(
      /Circuit breaker OPEN/,
    );

    expect(mockWarn).toHaveBeenCalledWith(
      expect.stringContaining(`Circuit breaker opened for "${key}"`),
    );
  });

  it('OPEN state rejects immediately without calling fn', async () => {
    const key = uniqueKey();
    const fn = jest.fn(() => Promise.reject(new Error('fail')));

    // Open the circuit
    for (let i = 0; i < 5; i++) {
      await expect(withCircuitBreaker(key, fn)).rejects.toThrow('fail');
    }
    expect(fn).toHaveBeenCalledTimes(5);

    // Now circuit is OPEN — fn should NOT be called
    const probeFn = jest.fn(() => Promise.resolve('nope'));
    await expect(withCircuitBreaker(key, probeFn)).rejects.toThrow(/Circuit breaker OPEN/);
    expect(probeFn).not.toHaveBeenCalled();
  });

  it('recovers to HALF_OPEN after recovery timeout and resets to CLOSED on success', async () => {
    jest.useFakeTimers();
    const key = uniqueKey();

    // Open the circuit
    for (let i = 0; i < 5; i++) {
      await expect(
        withCircuitBreaker(key, () => Promise.reject(new Error('fail'))),
      ).rejects.toThrow('fail');
    }

    // Verify it's OPEN
    await expect(withCircuitBreaker(key, () => Promise.resolve('nope'))).rejects.toThrow(
      /Circuit breaker OPEN/,
    );

    // Advance past recovery timeout (30s)
    jest.advanceTimersByTime(30_000);

    // Now it should transition to HALF_OPEN and allow the probe call through
    const result = await withCircuitBreaker(key, () => Promise.resolve('recovered'));
    expect(result).toBe('recovered');

    // Circuit should now be CLOSED — subsequent calls work normally
    const result2 = await withCircuitBreaker(key, () => Promise.resolve('normal'));
    expect(result2).toBe('normal');
  });

  it('HALF_OPEN failure sends circuit back to OPEN', async () => {
    jest.useFakeTimers();
    const key = uniqueKey();

    // Open the circuit
    for (let i = 0; i < 5; i++) {
      await expect(
        withCircuitBreaker(key, () => Promise.reject(new Error('fail'))),
      ).rejects.toThrow('fail');
    }

    // Advance past recovery timeout
    jest.advanceTimersByTime(30_000);

    // HALF_OPEN probe fails → circuit goes back to OPEN
    await expect(
      withCircuitBreaker(key, () => Promise.reject(new Error('still broken'))),
    ).rejects.toThrow('still broken');

    // Should be OPEN again — immediate rejection
    await expect(withCircuitBreaker(key, () => Promise.resolve('nope'))).rejects.toThrow(
      /Circuit breaker OPEN/,
    );
  });
});
