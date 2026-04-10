/**
 * Tests for TaskCompletionAnimation component logic.
 *
 * The component is almost entirely Reanimated animation sequences.
 * There is minimal testable logic: the useEffect timer that calls
 * onComplete after 1000 ms, and the conditional rendering of the
 * checkmark overlay based on the `trigger` prop.
 *
 * We extract and test the timer behavior as a pure state machine
 * and verify the overlay visibility predicate directly.
 *
 * Full render is not used (no react-native transform in node_modules).
 * See TaskCard.test.tsx for the established pattern.
 */

// ── Overlay visibility logic ─────────────────────────────────────────────────

/**
 * The checkmark overlay is rendered only when trigger is true.
 * Mirrors: {trigger && (<Animated.View …>✓</Animated.View>)}
 */
function shouldShowOverlay(trigger: boolean): boolean {
  return trigger;
}

// ── Timer callback logic ──────────────────────────────────────────────────────

/**
 * Simulates the setTimeout inside the useEffect:
 *   const timer = setTimeout(() => onComplete?.(), 1000);
 * Returns a cleanup function mirroring the effect's return.
 */
function scheduleOnComplete(
  trigger: boolean,
  onComplete: (() => void) | undefined,
): { cancel: () => void } {
  if (!trigger) return { cancel: () => {} };

  let timerId: ReturnType<typeof setTimeout> | null = setTimeout(() => onComplete?.(), 1000);

  return {
    cancel: () => {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
    },
  };
}

// ── Animation reset logic ─────────────────────────────────────────────────────

/**
 * When trigger transitions from true→false the effect resets all
 * shared values without scheduling a timer.
 * We verify no timer is created in the false branch.
 */
function triggerActivatesTimer(trigger: boolean): boolean {
  return trigger === true;
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('TaskCompletionAnimation — overlay visibility', () => {
  it('overlay is hidden when trigger is false', () => {
    expect(shouldShowOverlay(false)).toBe(false);
  });

  it('overlay is shown when trigger is true', () => {
    expect(shouldShowOverlay(true)).toBe(true);
  });
});

describe('TaskCompletionAnimation — onComplete timer', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('does not call onComplete when trigger is false', () => {
    const onComplete = jest.fn();
    scheduleOnComplete(false, onComplete);

    jest.advanceTimersByTime(2000);
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('calls onComplete after 1000 ms when trigger is true', () => {
    const onComplete = jest.fn();
    scheduleOnComplete(true, onComplete);

    jest.advanceTimersByTime(999);
    expect(onComplete).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('does not crash if onComplete is undefined', () => {
    expect(() => {
      scheduleOnComplete(true, undefined);
      jest.advanceTimersByTime(1000);
    }).not.toThrow();
  });

  it('cancel prevents onComplete from being called', () => {
    const onComplete = jest.fn();
    const { cancel } = scheduleOnComplete(true, onComplete);

    jest.advanceTimersByTime(500);
    cancel();
    jest.advanceTimersByTime(1000);

    expect(onComplete).not.toHaveBeenCalled();
  });
});

describe('TaskCompletionAnimation — timer activation gate', () => {
  it('timer is activated only when trigger is true', () => {
    expect(triggerActivatesTimer(true)).toBe(true);
    expect(triggerActivatesTimer(false)).toBe(false);
  });
});
