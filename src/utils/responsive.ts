/**
 * Responsive layout utilities for tablet and large screen support.
 *
 * Provides breakpoints and hooks for adaptive layouts that work
 * across phones, tablets, and web viewports.
 */
import { Dimensions } from 'react-native';
import { useState, useEffect } from 'react';

const BREAKPOINTS = {
  /** Small phone (< 375px) */
  sm: 375,
  /** Standard phone (375-767px) */
  md: 768,
  /** Tablet (768-1023px) */
  lg: 1024,
  /** Desktop / large tablet (>= 1024px) */
  xl: 1280,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

interface ScreenInfo {
  width: number;
  height: number;
  isTablet: boolean;
  isLandscape: boolean;
  breakpoint: Breakpoint;
}

function getScreenInfo(): ScreenInfo {
  const { width, height } = Dimensions.get('window');
  const isLandscape = width > height;
  const isTablet = Math.min(width, height) >= BREAKPOINTS.md;
  let breakpoint: Breakpoint = 'sm';
  if (width >= BREAKPOINTS.xl) breakpoint = 'xl';
  else if (width >= BREAKPOINTS.lg) breakpoint = 'lg';
  else if (width >= BREAKPOINTS.md) breakpoint = 'md';

  return { width, height, isTablet, isLandscape, breakpoint };
}

/**
 * Hook that provides responsive screen information.
 * Updates on dimension changes (rotation, window resize on web).
 */
export function useResponsive(): ScreenInfo {
  const [info, setInfo] = useState(getScreenInfo);

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', () => {
      setInfo(getScreenInfo());
    });
    return () => subscription.remove();
  }, []);

  return info;
}

/**
 * Returns the number of columns for a grid layout based on screen width.
 * Phones: 1 column, tablets portrait: 2, tablets landscape/desktop: 3.
 */
export function getGridColumns(info: ScreenInfo): number {
  if (info.breakpoint === 'xl') return 3;
  if (info.breakpoint === 'lg') return info.isLandscape ? 3 : 2;
  if (info.breakpoint === 'md') return 2;
  return 1;
}

/**
 * Returns a max content width for centered layouts on large screens.
 * Returns undefined on phones (no max width needed).
 */
export function getMaxContentWidth(info: ScreenInfo): number | undefined {
  if (info.breakpoint === 'xl') return 960;
  if (info.breakpoint === 'lg') return 840;
  if (info.breakpoint === 'md') return 720;
  return undefined;
}

export { BREAKPOINTS };
