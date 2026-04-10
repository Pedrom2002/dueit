import { logger } from '@/src/utils/logger';

const BASE_DELAY = 1000;
const MAX_DELAY = 10000;

// ---------------------------------------------------------------------------
// Circuit Breaker
// ---------------------------------------------------------------------------

type CircuitState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

interface CircuitBreaker {
  state: CircuitState;
  failures: number;
  lastFailureTime: number;
}

const circuits = new Map<string, CircuitBreaker>();
const FAILURE_THRESHOLD = 5;
const RECOVERY_TIMEOUT = 30_000;

function getCircuit(key: string): CircuitBreaker {
  let circuit = circuits.get(key);
  if (!circuit) {
    circuit = { state: 'CLOSED', failures: 0, lastFailureTime: 0 };
    circuits.set(key, circuit);
  }
  return circuit;
}

/**
 * Wraps an async call with the circuit breaker pattern.
 *
 * - **CLOSED** – requests flow normally. After {@link FAILURE_THRESHOLD}
 *   consecutive failures the circuit moves to OPEN.
 * - **OPEN** – requests are rejected immediately with a descriptive error.
 *   After {@link RECOVERY_TIMEOUT} ms the circuit transitions to HALF_OPEN.
 * - **HALF_OPEN** – a single probe request is allowed through.
 *   Success → CLOSED, failure → OPEN again.
 */
export async function withCircuitBreaker<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const circuit = getCircuit(key);

  // If OPEN, check whether the recovery window has elapsed.
  if (circuit.state === 'OPEN') {
    if (Date.now() - circuit.lastFailureTime >= RECOVERY_TIMEOUT) {
      circuit.state = 'HALF_OPEN';
    } else {
      throw new Error(
        `Circuit breaker OPEN for "${key}": ${circuit.failures} consecutive failures. ` +
          `Retry after ${Math.ceil((RECOVERY_TIMEOUT - (Date.now() - circuit.lastFailureTime)) / 1000)}s.`,
      );
    }
  }

  try {
    const result = await fn();

    // Success → reset to CLOSED.
    circuit.state = 'CLOSED';
    circuit.failures = 0;
    return result;
  } catch (err) {
    circuit.failures += 1;
    circuit.lastFailureTime = Date.now();

    if (circuit.state === 'HALF_OPEN' || circuit.failures >= FAILURE_THRESHOLD) {
      circuit.state = 'OPEN';
      logger.warn(`Circuit breaker opened for "${key}" after ${circuit.failures} failures`);
    }

    throw err;
  }
}

/**
 * Retries an async operation with exponential backoff + jitter.
 * Used by streak/badge/xp sync functions to deduplicate retry logic.
 */
export async function withRetry(
  fn: () => Promise<void>,
  label: string,
  retries = 2,
): Promise<void> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      await fn();
      return;
    } catch (err) {
      if (attempt === retries) {
        logger.warn(`${label} failed after ${retries + 1} attempts`, err);
        throw err;
      } else {
        const jitter = Math.random() * 500;
        const delay = Math.min(BASE_DELAY * Math.pow(2, attempt) + jitter, MAX_DELAY);
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }
}
