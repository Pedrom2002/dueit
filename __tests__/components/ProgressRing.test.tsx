/**
 * Tests for ProgressRing component logic.
 *
 * ProgressRing renders an SVG circular progress indicator using Reanimated.
 * We test the pure geometry math and progress clamping without mounting the
 * component, since react-native-svg requires a native renderer.
 *
 * Key formulas (from ProgressRing.tsx):
 *   radius          = (size - strokeWidth) / 2
 *   circumference   = 2 * Math.PI * radius
 *   strokeDashoffset = circumference * (1 - clampedProgress)
 *   label           = Math.round(clampedProgress * 100) + '%'
 */

// ── Geometry helpers (mirror ProgressRing.tsx) ────────────────────────────────

function calcRadius(size: number, strokeWidth: number): number {
  return (size - strokeWidth) / 2;
}

function calcCircumference(radius: number): number {
  return 2 * Math.PI * radius;
}

function calcStrokeDashoffset(circumference: number, progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return circumference * (1 - clamped);
}

function calcLabel(progress: number): string {
  const clamped = Math.max(0, Math.min(1, progress));
  return `${Math.round(clamped * 100)}%`;
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('ProgressRing — radius calculation', () => {
  it('computes radius from default props (size=48, strokeWidth=4)', () => {
    expect(calcRadius(48, 4)).toBe(22);
  });

  it('computes radius for custom size and strokeWidth', () => {
    expect(calcRadius(100, 10)).toBe(45);
    expect(calcRadius(64, 6)).toBe(29);
  });
});

describe('ProgressRing — circumference', () => {
  it('matches 2 * PI * radius for default radius (22)', () => {
    const radius = calcRadius(48, 4); // 22
    const circumference = calcCircumference(radius);
    expect(circumference).toBeCloseTo(2 * Math.PI * 22, 5);
  });

  it('is always positive for any valid size/strokeWidth', () => {
    [48, 64, 80, 100].forEach((size) => {
      const r = calcRadius(size, 4);
      expect(calcCircumference(r)).toBeGreaterThan(0);
    });
  });
});

describe('ProgressRing — strokeDashoffset', () => {
  const radius = calcRadius(48, 4); // 22
  const circumference = calcCircumference(radius);

  it('offset is 0 at 100% progress (full ring)', () => {
    expect(calcStrokeDashoffset(circumference, 1)).toBeCloseTo(0, 5);
  });

  it('offset equals circumference at 0% progress (empty ring)', () => {
    expect(calcStrokeDashoffset(circumference, 0)).toBeCloseTo(circumference, 5);
  });

  it('offset is half circumference at 50% progress', () => {
    expect(calcStrokeDashoffset(circumference, 0.5)).toBeCloseTo(circumference * 0.5, 5);
  });

  it('clamps progress > 1 to 1 (no negative offset)', () => {
    expect(calcStrokeDashoffset(circumference, 1.5)).toBeCloseTo(0, 5);
  });

  it('clamps progress < 0 to 0 (offset equals circumference)', () => {
    expect(calcStrokeDashoffset(circumference, -0.5)).toBeCloseTo(circumference, 5);
  });
});

describe('ProgressRing — accessibility label', () => {
  it('shows "0%" for progress 0', () => {
    expect(calcLabel(0)).toBe('0%');
  });

  it('shows "50%" for progress 0.5', () => {
    expect(calcLabel(0.5)).toBe('50%');
  });

  it('shows "100%" for progress 1', () => {
    expect(calcLabel(1)).toBe('100%');
  });

  it('rounds fractional percentages correctly', () => {
    expect(calcLabel(0.333)).toBe('33%');
    expect(calcLabel(0.667)).toBe('67%');
    expect(calcLabel(0.999)).toBe('100%');
  });

  it('clamps and labels values outside [0, 1]', () => {
    expect(calcLabel(2)).toBe('100%');
    expect(calcLabel(-1)).toBe('0%');
  });
});
