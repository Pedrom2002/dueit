# Guia de Implementação UI/UX - Torg

> Código pronto a usar para cada melhoria visual e de interação

---

## 1. Packages a Instalar

```bash
npx expo install expo-haptics expo-blur
npm install moti
npx expo install lottie-react-native
npx expo install @expo-google-fonts/plus-jakarta-sans expo-font
```

---

## 2. Haptics Utility (Criar Primeiro)

```typescript
// src/utils/haptics.ts
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

const isNative = Platform.OS === 'ios' || Platform.OS === 'android';

export const haptics = {
  /** Lightest - selections, toggles, chip presses */
  selection: () => isNative && Haptics.selectionAsync(),

  /** Light - button presses, card taps */
  light: () => isNative && Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),

  /** Medium - swipe threshold, drag start */
  medium: () => isNative && Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),

  /** Heavy - destructive actions, long press */
  heavy: () => isNative && Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),

  /** Success - task completion, pairing */
  success: () => isNative && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),

  /** Warning - overdue alerts */
  warning: () => isNative && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning),

  /** Error - validation, delete confirmation */
  error: () => isNative && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
};
```

### Onde Usar Haptics

| Componente | Acção | Tipo |
|-----------|-------|------|
| TaskCard | Checkbox toggle | `haptics.success()` |
| TaskCard | Swipe threshold | `haptics.medium()` |
| TaskCard | Long press delete | `haptics.heavy()` |
| TaskCard | Card tap | `haptics.light()` |
| CategoryChips | Chip selection | `haptics.selection()` |
| QuickAdd | Submit task | `haptics.success()` |
| Tab bar | Tab change | `haptics.selection()` |
| SortSelector | Sort change | `haptics.selection()` |
| Pairing | Code shared | `haptics.success()` |
| CompleteModal | Confirm | `haptics.success()` |
| Dialog delete | Confirm delete | `haptics.error()` |
| Pull-to-refresh | Triggered | `haptics.light()` |

---

## 3. Fix: Theme Mode Not Applied

**Problema**: `uiStore.themeMode` nunca é usado no root layout.

```typescript
// app/_layout.tsx - alterar a função RootLayout:
function RootLayout() {
  const systemColorScheme = useColorScheme();
  const themeMode = useUIStore((s) => s.themeMode);

  const effectiveScheme = themeMode === 'system'
    ? systemColorScheme
    : themeMode;

  const isDark = effectiveScheme === 'dark';
  const theme = isDark ? darkTheme : lightTheme;

  // ... rest igual, usar isDark para StatusBar:
  <StatusBar style={isDark ? 'light' : 'dark'} animated />
}
```

---

## 4. Font Custom - Plus Jakarta Sans

```typescript
// app/_layout.tsx - adicionar import e loading:
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';

function RootLayout() {
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;
  // ... rest
}
```

```typescript
// src/theme/index.ts - actualizar fontConfig:
const fontConfig = {
  displayLarge:  { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 40, letterSpacing: -1.0, lineHeight: 48 },
  displayMedium: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 34, letterSpacing: -0.5, lineHeight: 42 },
  displaySmall:  { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 28, letterSpacing: -0.3, lineHeight: 36 },
  headlineLarge:  { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 24, letterSpacing: -0.3, lineHeight: 32 },
  headlineMedium: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 20, letterSpacing: -0.2, lineHeight: 28 },
  headlineSmall:  { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 18, letterSpacing: 0, lineHeight: 24 },
  titleLarge:  { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 20, letterSpacing: 0, lineHeight: 28 },
  titleMedium: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 16, letterSpacing: 0.1, lineHeight: 24 },
  titleSmall:  { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 14, letterSpacing: 0.1, lineHeight: 20 },
  bodyLarge:  { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 16, letterSpacing: 0.1, lineHeight: 24 },
  bodyMedium: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 14, letterSpacing: 0.15, lineHeight: 20 },
  bodySmall:  { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, letterSpacing: 0.2, lineHeight: 16 },
  labelLarge:  { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14, letterSpacing: 0.1, lineHeight: 20 },
  labelMedium: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 12, letterSpacing: 0.3, lineHeight: 16 },
  labelSmall:  { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 11, letterSpacing: 0.3, lineHeight: 16 },
};
```

---

## 5. Floating Tab Bar

```typescript
// app/(tabs)/_layout.tsx - actualizar screenOptions:
<Tabs
  screenOptions={{
    tabBarActiveTintColor: colors.coral,
    tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
    tabBarStyle: {
      position: 'absolute',
      bottom: Platform.OS === 'ios' ? 20 : 12,
      left: 16,
      right: 16,
      height: 64,
      borderRadius: 22,
      borderTopWidth: 0,
      backgroundColor: isDark
        ? 'rgba(28, 28, 48, 0.92)'
        : 'rgba(255, 255, 255, 0.92)',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: isDark ? 0.4 : 0.12,
      shadowRadius: 24,
      elevation: 12,
      borderWidth: isDark ? 1 : 0,
      borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'transparent',
    },
    tabBarLabelStyle: { fontSize: 10, fontWeight: '600', marginTop: -2 },
    tabBarItemStyle: { paddingTop: 8 },
  }}
>
```

**Create Tab como FAB**:
```typescript
<Tabs.Screen
  name="create"
  options={{
    title: '',
    tabBarIcon: ({ focused }) => (
      <View style={{
        width: 48, height: 48, borderRadius: 16,
        backgroundColor: colors.coral,
        justifyContent: 'center', alignItems: 'center',
        marginTop: -16,
        shadowColor: colors.coral, shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35, shadowRadius: 8, elevation: 6,
      }}>
        <MaterialCommunityIcons name="plus" size={26} color="#FFFFFF" />
      </View>
    ),
    tabBarLabel: () => null,
  }}
/>
```

**Nota**: Aumentar `spacing.scrollBottom` para `120` em todos os ecrãs com scroll.

---

## 6. TaskCard Melhorado

### Animação de Conclusão
```typescript
// Em TaskCard.tsx, adicionar:
import { haptics } from '@/src/utils/haptics';
import { withSpring } from 'react-native-reanimated';

const checkScale = useSharedValue(1);

const handleToggle = useCallback(() => {
  haptics.success();

  checkScale.value = withSequence(
    withTiming(0.7, { duration: 60 }),
    withSpring(1.15, { damping: 8, stiffness: 300 }),
    withSpring(1, { damping: 12, stiffness: 200 }),
  );

  cardScale.value = withSequence(
    withTiming(0.98, { duration: 80 }),
    withSpring(1, { damping: 15, stiffness: 200 }),
  );

  onToggleComplete?.(task);
}, [onToggleComplete, task, cardScale, checkScale]);

const checkboxStyle = useAnimatedStyle(() => ({
  transform: [{ scale: checkScale.value }],
}));
```

### Priority Bar + Subtask Progress
```typescript
// Actualizar container style:
container: {
  flexDirection: 'row',
  alignItems: 'flex-start',
  minHeight: 56,
  paddingVertical: spacing.md,
  paddingRight: spacing.lg,
  marginHorizontal: spacing.lg,
  marginBottom: spacing.sm,
  borderRadius: 14,
  backgroundColor: theme.colors.surface,
  ...(isDark ? {
    borderWidth: 1,
    borderColor: theme.colors.outlineVariant,
  } : {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  }),
  borderLeftWidth: priorityColor ? 3 : 0,
  borderLeftColor: priorityColor ?? 'transparent',
},
```

### Subtask Progress Bar
```typescript
{task.subtasks.length > 0 && (
  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm }}>
    <View style={{
      flex: 1, height: 3, borderRadius: 1.5,
      backgroundColor: 'rgba(0,0,0,0.06)', overflow: 'hidden',
    }}>
      <View style={{
        height: '100%', borderRadius: 1.5,
        backgroundColor: colors.success,
        width: `${(task.subtasks.filter(s => s.completed).length / task.subtasks.length) * 100}%`,
      }} />
    </View>
    <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginLeft: spacing.xs }}>
      {task.subtasks.filter(s => s.completed).length}/{task.subtasks.length}
    </Text>
  </View>
)}
```

### Haptic no Swipe Threshold
```typescript
const hasTriggeredHaptic = useSharedValue(false);

const swipeGesture = Gesture.Pan()
  .activeOffsetX([-20, 20])
  .onUpdate((e) => {
    translateX.value = e.translationX;
    const pastThreshold = Math.abs(e.translationX) > SWIPE_THRESHOLD;
    if (pastThreshold && !hasTriggeredHaptic.value) {
      hasTriggeredHaptic.value = true;
      runOnJS(haptics.medium)();
    } else if (!pastThreshold) {
      hasTriggeredHaptic.value = false;
    }
  })
  .onEnd((e) => {
    hasTriggeredHaptic.value = false;
    // ... rest igual
  });
```

### Staggered List Animation
```typescript
// Aceitar index prop:
interface TaskCardProps {
  task: Task;
  index?: number;
  // ... rest
}

// Usar no entering:
<Animated.View
  entering={FadeInDown.delay((index ?? 0) * 50).duration(250).springify().damping(18)}
  exiting={FadeOut.duration(150)}
  layout={LinearTransition.springify().damping(20).stiffness(200)}
>
```

---

## 7. Animated Tab Icon

```typescript
// src/components/AnimatedTabIcon.tsx
import { useEffect } from 'react';
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withTiming, withSpring } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { haptics } from '@/src/utils/haptics';

export function AnimatedTabIcon({ name, color, size, focused }: {
  name: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
  size: number;
  focused: boolean;
}) {
  const scale = useSharedValue(1);

  useEffect(() => {
    if (focused) {
      scale.value = withSequence(
        withTiming(1.2, { duration: 100 }),
        withSpring(1, { damping: 10, stiffness: 200 }),
      );
      haptics.selection();
    }
  }, [focused]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <MaterialCommunityIcons name={name} size={size} color={color} />
    </Animated.View>
  );
}
```

---

## 8. PressableScale Reutilizável

```typescript
// src/components/PressableScale.tsx
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Pressable, type PressableProps } from 'react-native';
import { haptics } from '@/src/utils/haptics';

interface PressableScaleProps extends PressableProps {
  scaleDown?: number;
  hapticType?: 'light' | 'selection' | 'medium' | 'none';
  children: React.ReactNode;
}

export function PressableScale({
  scaleDown = 0.97,
  hapticType = 'light',
  children,
  onPressIn,
  ...props
}: PressableScaleProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPressIn={(e) => {
        scale.value = withSpring(scaleDown, { damping: 15, stiffness: 300 });
        if (hapticType !== 'none') haptics[hapticType]();
        onPressIn?.(e);
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 15, stiffness: 200 });
      }}
      {...props}
    >
      <Animated.View style={animatedStyle}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
```

---

## 9. Smart Cards no Ecrã Hoje

Substituir as stats cards actuais por:

```typescript
// Estilo Apple Reminders - smart list cards
<View style={styles.smartCards}>
  <PressableScale style={[styles.smartCard, { backgroundColor: colors.coralLight }]}>
    <MaterialCommunityIcons name="calendar-today" size={28} color={colors.coral} />
    <Text variant="headlineMedium" style={{ color: colors.coral, fontWeight: '700' }}>
      {pendingToday.length}
    </Text>
    <Text variant="labelMedium" style={{ color: colors.coralDark }}>{t('home.today')}</Text>
  </PressableScale>

  <PressableScale style={[styles.smartCard, { backgroundColor: colors.tealLight }]}>
    <MaterialCommunityIcons name="calendar-clock" size={28} color={colors.teal} />
    <Text variant="headlineMedium" style={{ color: colors.teal, fontWeight: '700' }}>
      {upcomingCount}
    </Text>
    <Text variant="labelMedium" style={{ color: colors.tealDark }}>{t('home.upcoming')}</Text>
  </PressableScale>

  <PressableScale style={[styles.smartCard, { backgroundColor: '#FEF0F0' }]}>
    <MaterialCommunityIcons name="alert-circle" size={28} color={colors.error} />
    <Text variant="headlineMedium" style={{ color: colors.error, fontWeight: '700' }}>
      {overdueTasks.length}
    </Text>
    <Text variant="labelMedium" style={{ color: '#C04040' }}>{t('tasks.overdue')}</Text>
  </PressableScale>

  <PressableScale style={[styles.smartCard, { backgroundColor: '#ECFAF0' }]}>
    <MaterialCommunityIcons name="check-all" size={28} color={colors.success} />
    <Text variant="headlineMedium" style={{ color: colors.success, fontWeight: '700' }}>
      {completedToday}
    </Text>
    <Text variant="labelMedium" style={{ color: '#2E8A5A' }}>{t('tasks.completed')}</Text>
  </PressableScale>
</View>

// Styles:
smartCards: {
  flexDirection: 'row', flexWrap: 'wrap',
  paddingHorizontal: spacing.lg, gap: spacing.sm, marginBottom: spacing.lg,
},
smartCard: {
  flex: 1, minWidth: '45%', padding: spacing.lg,
  borderRadius: 18, gap: spacing.xs,
},
```

---

## 10. Progress Ring Component

```typescript
// src/components/ProgressRing.tsx
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import { useEffect } from 'react';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface ProgressRingProps {
  progress: number; // 0 to 1
  size: number;
  strokeWidth: number;
  color: string;
  bgColor: string;
}

export function ProgressRing({ progress, size, strokeWidth, color, bgColor }: ProgressRingProps) {
  const animatedProgress = useSharedValue(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    animatedProgress.value = withTiming(progress, { duration: 600 });
  }, [progress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - animatedProgress.value),
  }));

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={bgColor} strokeWidth={strokeWidth} fill="none"
        />
        <AnimatedCircle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={color} strokeWidth={strokeWidth} fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          animatedProps={animatedProps}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
    </View>
  );
}
```

---

## 11. Ordem de Implementação

| # | Melhoria | Tempo | Impacto |
|---|---------|-------|---------|
| 1 | Criar `haptics.ts` + adicionar expo-haptics | 15 min | Alto |
| 2 | Fix themeMode no root layout | 5 min | Alto |
| 3 | Instalar Plus Jakarta Sans | 20 min | Alto |
| 4 | Floating tab bar + Create FAB | 30 min | Alto |
| 5 | AnimatedTabIcon | 15 min | Médio |
| 6 | TaskCard animações + haptics | 30 min | Alto |
| 7 | Smart Cards no Today | 30 min | Alto |
| 8 | ProgressRing component | 20 min | Médio |
| 9 | PressableScale component | 15 min | Médio |
| 10 | Staggered list animations | 15 min | Médio |
| 11 | Priority bar + subtask progress | 20 min | Médio |
| 12 | Fix hardcoded colors | 15 min | Médio |

**Total**: ~4 horas para todas as melhorias visuais
