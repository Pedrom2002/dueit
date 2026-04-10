// Minimal Reanimated 4 mock for Jest
// Provides noop implementations for all Reanimated APIs used in the app

const React = require('react');

const NOOP = () => {};
const IDENTITY = (v) => v;
const NOOP_HOOK = () => ({ value: 0 });
const NOOP_NODE = { value: 0 };

// Shared values
const useSharedValue = (init) => ({ value: init });
const useAnimatedStyle = (fn) => fn();
const useDerivedValue = (fn) => ({ value: fn() });
const useAnimatedScrollHandler = () => NOOP;
const useAnimatedRef = () => ({ current: null });
const useAnimatedGestureHandler = () => ({});
const withTiming = IDENTITY;
const withSpring = IDENTITY;
const withDelay = (_, anim) => anim;
const withSequence = (...anims) => anims[anims.length - 1];
const withRepeat = IDENTITY;
const interpolate = IDENTITY;
const Extrapolation = { CLAMP: 'clamp', EXTEND: 'extend', IDENTITY: 'identity' };

// Layout animations
const FadeIn = { duration: () => FadeIn, delay: () => FadeIn, springify: () => FadeIn };
const FadeOut = { duration: () => FadeOut, delay: () => FadeOut, springify: () => FadeOut };
const FadeInDown = { duration: () => FadeInDown, delay: () => FadeInDown, springify: () => FadeInDown };
const FadeInUp = { duration: () => FadeInUp, delay: () => FadeInUp, springify: () => FadeInUp };
const FadeOutDown = { duration: () => FadeOutDown, delay: () => FadeOutDown, springify: () => FadeOutDown };
const FadeOutUp = { duration: () => FadeOutUp, delay: () => FadeOutUp, springify: () => FadeOutUp };
const SlideInRight = { duration: () => SlideInRight, delay: () => SlideInRight, springify: () => SlideInRight };
const SlideOutLeft = { duration: () => SlideOutLeft, delay: () => SlideOutLeft, springify: () => SlideOutLeft };
const SlideInLeft = { duration: () => SlideInLeft, delay: () => SlideInLeft, springify: () => SlideInLeft };
const SlideOutRight = { duration: () => SlideOutRight, delay: () => SlideOutRight, springify: () => SlideOutRight };
const ZoomIn = { duration: () => ZoomIn, delay: () => ZoomIn, springify: () => ZoomIn };
const ZoomOut = { duration: () => ZoomOut, delay: () => ZoomOut, springify: () => ZoomOut };
const Layout = { duration: () => Layout, springify: () => Layout };
const LinearTransition = { duration: () => LinearTransition, springify: () => LinearTransition };

// Easing
const Easing = {
  linear: IDENTITY,
  ease: IDENTITY,
  bezier: () => IDENTITY,
  in: () => IDENTITY,
  out: () => IDENTITY,
  inOut: () => IDENTITY,
};

// Animated component wrapper
function createAnimatedComponent(Component) {
  const AnimatedComp = React.forwardRef((props, ref) =>
    React.createElement(Component, { ...props, ref })
  );
  AnimatedComp.displayName = `Animated(${Component.displayName || Component.name || 'Component'})`;
  return AnimatedComp;
}

const Animated = {
  View: createAnimatedComponent('View'),
  Text: createAnimatedComponent('Text'),
  Image: createAnimatedComponent('Image'),
  ScrollView: createAnimatedComponent('ScrollView'),
  FlatList: createAnimatedComponent('FlatList'),
  createAnimatedComponent,
};

module.exports = {
  __esModule: true,
  default: Animated,
  ...Animated,
  useSharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useAnimatedScrollHandler,
  useAnimatedRef,
  useAnimatedGestureHandler,
  withTiming,
  withSpring,
  withDelay,
  withSequence,
  withRepeat,
  interpolate,
  Extrapolation,
  Easing,
  FadeIn,
  FadeOut,
  FadeInDown,
  FadeInUp,
  FadeOutDown,
  FadeOutUp,
  SlideInRight,
  SlideOutLeft,
  SlideInLeft,
  SlideOutRight,
  ZoomIn,
  ZoomOut,
  Layout,
  LinearTransition,
  runOnJS: (fn) => fn,
  runOnUI: (fn) => fn,
  cancelAnimation: NOOP,
  measure: () => ({ x: 0, y: 0, width: 0, height: 0, pageX: 0, pageY: 0 }),
};
