# Guia de Implementação - Gamificação e Funcionalidades Sociais

> Sistema de streaks, badges, reações e notificações para o Torg

---

## 1. Sistema de Streaks

### Data Model (Firestore)

```typescript
// Firestore: /couples/{coupleId}/streaks/{odxUserId}
interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;      // "YYYY-MM-DD"
  totalActiveDays: number;
  updatedAt: Timestamp;
}
```

### Service

```typescript
// src/services/streakService.ts
import { doc, getDoc, setDoc, increment, Timestamp } from 'firebase/firestore';
import { db } from './firebase';

function getTodayString(timezone: string): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: timezone });
}

function getYesterdayString(timezone: string): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toLocaleDateString('en-CA', { timeZone: timezone });
}

export async function recordTaskCompletion(
  coupleId: string,
  userId: string,
  timezone: string,
): Promise<{ newStreak: number; isNewRecord: boolean }> {
  const today = getTodayString(timezone);
  const yesterday = getYesterdayString(timezone);
  const streakRef = doc(db, 'couples', coupleId, 'streaks', userId);
  const snap = await getDoc(streakRef);

  let currentStreak = 1;
  let longestStreak = 1;
  let isNewRecord = false;

  if (snap.exists()) {
    const data = snap.data() as StreakData;

    if (data.lastActiveDate === today) {
      return { newStreak: data.currentStreak, isNewRecord: false };
    }

    if (data.lastActiveDate === yesterday) {
      currentStreak = data.currentStreak + 1;
    }

    longestStreak = Math.max(currentStreak, data.longestStreak);
    isNewRecord = currentStreak > data.longestStreak;
  }

  await setDoc(streakRef, {
    currentStreak,
    longestStreak,
    lastActiveDate: today,
    totalActiveDays: increment(1),
    updatedAt: Timestamp.now(),
  }, { merge: true });

  return { newStreak: currentStreak, isNewRecord };
}
```

### UI: Streak Badge

```typescript
// src/components/StreakBadge.tsx
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withTiming, withSpring } from 'react-native-reanimated';
import { colors, spacing } from '@/src/theme';

interface StreakBadgeProps {
  streak: number;
  compact?: boolean;
}

export function StreakBadge({ streak, compact = false }: StreakBadgeProps) {
  if (streak <= 0) return null;

  const color = streak >= 30
    ? colors.priorityUrgent
    : streak >= 7
    ? '#F5A623'
    : colors.coral;

  if (compact) {
    return (
      <View style={[styles.compactBadge, { backgroundColor: color + '15' }]}>
        <MaterialCommunityIcons name="fire" size={14} color={color} />
        <Text variant="labelSmall" style={{ color, fontWeight: '700' }}>{streak}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.badge, { backgroundColor: color + '10' }]}>
      <MaterialCommunityIcons name="fire" size={24} color={color} />
      <View>
        <Text variant="titleMedium" style={{ color, fontWeight: '700' }}>{streak}</Text>
        <Text variant="labelSmall" style={{ color: color + '99' }}>
          {streak === 1 ? 'day' : 'days'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
  },
  compactBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 10,
  },
});
```

### Integração com Task Completion

```typescript
// Em useTasks.ts, no toggleComplete mutation:
onSuccess: async (_, { taskId }) => {
  const task = queryClient.getQueryData<Task[]>(['tasks', coupleId])
    ?.find(t => t.id === taskId);

  if (task?.status !== 'completed') {
    // Task foi completada
    const { newStreak, isNewRecord } = await recordTaskCompletion(
      coupleId, userId, user.timezone ?? 'Europe/Lisbon'
    );

    if (isNewRecord && newStreak >= 7) {
      // Mostrar celebração especial
      showConfetti();
    }
  }
}
```

---

## 2. Sistema de "Obrigado" / Reações

### Data Model

```typescript
// Firestore: /couples/{coupleId}/reactions/{reactionId}
interface Reaction {
  taskId: string;
  fromUserId: string;
  toUserId: string;
  type: 'thanks' | 'love' | 'star';
  createdAt: Timestamp;
  seen: boolean;
}
```

### Service

```typescript
// src/services/reactionService.ts
import { collection, addDoc, query, where, onSnapshot, updateDoc, doc, Timestamp, getDocs, orderBy, limit } from 'firebase/firestore';
import { db } from './firebase';

const reactionsRef = (coupleId: string) =>
  collection(db, 'couples', coupleId, 'reactions');

export async function sendReaction(
  coupleId: string,
  taskId: string,
  fromUserId: string,
  toUserId: string,
  type: 'thanks' | 'love' | 'star',
): Promise<void> {
  // Verificar se já reagiu a esta tarefa
  const existing = await getDocs(query(
    reactionsRef(coupleId),
    where('taskId', '==', taskId),
    where('fromUserId', '==', fromUserId),
    limit(1),
  ));

  if (!existing.empty) return; // Já reagiu

  await addDoc(reactionsRef(coupleId), {
    taskId,
    fromUserId,
    toUserId,
    type,
    createdAt: Timestamp.now(),
    seen: false,
  });
}

export function subscribeUnseenReactions(
  coupleId: string,
  userId: string,
  onData: (reactions: Array<Reaction & { id: string }>) => void,
): () => void {
  const q = query(
    reactionsRef(coupleId),
    where('toUserId', '==', userId),
    where('seen', '==', false),
    orderBy('createdAt', 'desc'),
  );

  return onSnapshot(q, (snap) => {
    onData(snap.docs.map(d => ({ id: d.id, ...d.data() } as Reaction & { id: string })));
  });
}

export async function markReactionSeen(coupleId: string, reactionId: string): Promise<void> {
  await updateDoc(doc(db, 'couples', coupleId, 'reactions', reactionId), { seen: true });
}
```

### UI: Reaction Bar no TaskCard

```typescript
// Adicionar ao TaskCard quando tarefa foi completada pelo parceiro:

function ReactionBar({ task, currentUserId, coupleId }: {
  task: Task;
  currentUserId: string;
  coupleId: string;
}) {
  const [reacted, setReacted] = useState(false);

  if (task.status !== 'completed' || task.completedBy === currentUserId) return null;

  const handleReact = async (type: 'thanks' | 'love' | 'star') => {
    haptics.success();
    setReacted(true);
    await sendReaction(coupleId, task.id, currentUserId, task.completedBy!, type);
  };

  if (reacted) {
    return (
      <MotiView from={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}>
        <Text variant="bodySmall" style={{ color: colors.coral }}>
          {t('reactions.sent')} ❤️
        </Text>
      </MotiView>
    );
  }

  return (
    <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs }}>
      <IconButton icon="hand-clap" size={18} onPress={() => handleReact('thanks')} />
      <IconButton icon="heart" size={18} onPress={() => handleReact('love')} />
      <IconButton icon="star" size={18} onPress={() => handleReact('star')} />
    </View>
  );
}
```

---

## 3. Confetti / Celebrações

### Instalação

```bash
npm install react-native-confetti-cannon
```

### Componente Global

```typescript
// src/components/CelebrationOverlay.tsx
import React, { useRef, useImperativeHandle, forwardRef, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';
import { colors } from '@/src/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface CelebrationRef {
  celebrate: () => void;
}

export const CelebrationOverlay = forwardRef<CelebrationRef>(function CelebrationOverlay(_, ref) {
  const confettiRef = useRef<ConfettiCannon>(null);
  const [show, setShow] = useState(false);

  useImperativeHandle(ref, () => ({
    celebrate: () => {
      setShow(true);
      confettiRef.current?.start();
      setTimeout(() => setShow(false), 4000);
    },
  }));

  if (!show) return null;

  return (
    <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
      <ConfettiCannon
        ref={confettiRef}
        count={100}
        origin={{ x: SCREEN_WIDTH / 2, y: -10 }}
        autoStart
        fadeOut
        fallSpeed={3000}
        explosionSpeed={350}
        colors={[colors.coral, colors.teal, colors.success, '#F5A623', '#E8D5F5']}
      />
    </View>
  );
});
```

### Usar no Root Layout

```typescript
// app/_layout.tsx
const celebrationRef = useRef<CelebrationRef>(null);

// Passar via context ou store
<CelebrationOverlay ref={celebrationRef} />
```

### Quando Celebrar
1. Todas as tarefas do dia concluídas (ambos os parceiros)
2. Streak milestone (7, 14, 30, 60, 100 dias)
3. Achievement desbloqueado
4. Pairing bem sucedido
5. 100ª tarefa completada

---

## 4. Achievement Badges

### Definições

```typescript
// src/data/achievements.ts
export interface AchievementDef {
  id: string;
  icon: string;
  titleKey: string;
  descriptionKey: string;
  category: 'streak' | 'volume' | 'teamwork' | 'special';
  threshold: number;
  color: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  // Streaks
  { id: 'streak_3', icon: 'fire', titleKey: 'achievements.streak3', descriptionKey: 'achievements.streak3Desc', category: 'streak', threshold: 3, color: '#F5A623' },
  { id: 'streak_7', icon: 'fire', titleKey: 'achievements.streak7', descriptionKey: 'achievements.streak7Desc', category: 'streak', threshold: 7, color: '#E8725A' },
  { id: 'streak_30', icon: 'fire', titleKey: 'achievements.streak30', descriptionKey: 'achievements.streak30Desc', category: 'streak', threshold: 30, color: '#D93B3B' },

  // Volume
  { id: 'tasks_10', icon: 'check-circle', titleKey: 'achievements.tasks10', descriptionKey: 'achievements.tasks10Desc', category: 'volume', threshold: 10, color: '#4CAF7A' },
  { id: 'tasks_50', icon: 'check-bold', titleKey: 'achievements.tasks50', descriptionKey: 'achievements.tasks50Desc', category: 'volume', threshold: 50, color: '#4CAF7A' },
  { id: 'tasks_100', icon: 'trophy', titleKey: 'achievements.tasks100', descriptionKey: 'achievements.tasks100Desc', category: 'volume', threshold: 100, color: '#F5A623' },

  // Teamwork
  { id: 'balanced_week', icon: 'scale-balance', titleKey: 'achievements.balanced', descriptionKey: 'achievements.balancedDesc', category: 'teamwork', threshold: 1, color: '#5BA4C9' },
  { id: 'thanks_5', icon: 'heart', titleKey: 'achievements.thanks5', descriptionKey: 'achievements.thanks5Desc', category: 'teamwork', threshold: 5, color: '#E8725A' },
  { id: 'thanks_20', icon: 'heart-multiple', titleKey: 'achievements.thanks20', descriptionKey: 'achievements.thanks20Desc', category: 'teamwork', threshold: 20, color: '#E8725A' },

  // Special
  { id: 'early_bird', icon: 'weather-sunny', titleKey: 'achievements.earlyBird', descriptionKey: 'achievements.earlyBirdDesc', category: 'special', threshold: 1, color: '#F0A050' },
  { id: 'night_owl', icon: 'weather-night', titleKey: 'achievements.nightOwl', descriptionKey: 'achievements.nightOwlDesc', category: 'special', threshold: 1, color: '#252540' },
];
```

### i18n Keys

```typescript
// src/i18n/pt.ts - adicionar:
achievements: {
  streak3: 'Faísca',
  streak3Desc: '3 dias consecutivos com tarefas concluídas',
  streak7: 'Semana Perfeita',
  streak7Desc: '7 dias consecutivos com tarefas concluídas',
  streak30: 'Imparável',
  streak30Desc: '30 dias consecutivos com tarefas concluídas',
  tasks10: 'Primeiro Marco',
  tasks10Desc: '10 tarefas concluídas',
  tasks50: 'Produtivo',
  tasks50Desc: '50 tarefas concluídas',
  tasks100: 'Mestre da Casa',
  tasks100Desc: '100 tarefas concluídas',
  balanced: 'Equilibristas',
  balancedDesc: 'Distribuição 50/50 durante uma semana',
  thanks5: 'Agradecido/a',
  thanks5Desc: 'Enviar 5 agradecimentos ao parceiro/a',
  thanks20: 'Coração Generoso',
  thanks20Desc: 'Enviar 20 agradecimentos ao parceiro/a',
  earlyBird: 'Madrugador/a',
  earlyBirdDesc: 'Completar tarefa antes das 7h',
  nightOwl: 'Coruja',
  nightOwlDesc: 'Completar tarefa depois das 23h',
},
```

---

## 5. Notification Channels e Smart Timing

### Categorias de Notificação

```typescript
// src/services/notificationCategories.ts
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export async function setupNotificationCategories(): Promise<void> {
  // Action buttons para reminders
  await Notifications.setNotificationCategoryAsync('TASK_REMINDER', [
    { identifier: 'MARK_DONE', buttonTitle: 'Feito ✓', options: { opensAppToForeground: false } },
    { identifier: 'SNOOZE_1H', buttonTitle: 'Adiar 1h', options: { opensAppToForeground: false } },
    { identifier: 'VIEW', buttonTitle: 'Ver', options: { opensAppToForeground: true } },
  ]);

  await Notifications.setNotificationCategoryAsync('WEEKLY_SUMMARY', [
    { identifier: 'VIEW_STATS', buttonTitle: 'Ver Stats', options: { opensAppToForeground: true } },
  ]);

  await Notifications.setNotificationCategoryAsync('PARTNER_ACTIVITY', [
    { identifier: 'REACT', buttonTitle: 'Obrigado!', options: { opensAppToForeground: false } },
  ]);

  // Android channels
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('task-reminders', {
      name: 'Lembretes de Tarefas',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      sound: 'default',
    });
    await Notifications.setNotificationChannelAsync('partner-activity', {
      name: 'Actividade do Parceiro',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
    await Notifications.setNotificationChannelAsync('weekly-summary', {
      name: 'Resumo Semanal',
      importance: Notifications.AndroidImportance.LOW,
    });
    await Notifications.setNotificationChannelAsync('achievements', {
      name: 'Conquistas',
      importance: Notifications.AndroidImportance.DEFAULT,
      sound: 'default',
    });
  }
}
```

### Quiet Hours

```typescript
// src/utils/quietHours.ts
export function isInQuietHours(date: Date, start: string, end: string): boolean {
  const [startH, startM] = start.split(':').map(Number);
  const [endH, endM] = end.split(':').map(Number);
  const minutes = date.getHours() * 60 + date.getMinutes();
  const startMin = startH * 60 + startM;
  const endMin = endH * 60 + endM;

  if (startMin > endMin) {
    return minutes >= startMin || minutes < endMin; // Crosses midnight
  }
  return minutes >= startMin && minutes < endMin;
}

export function adjustForQuietHours(triggerDate: Date, endTime: string): Date {
  const [endH, endM] = endTime.split(':').map(Number);
  const adjusted = new Date(triggerDate);
  adjusted.setHours(endH, endM, 0, 0);
  if (adjusted <= triggerDate) adjusted.setDate(adjusted.getDate() + 1);
  return adjusted;
}
```

### Handler de Notification Actions

```typescript
// Em useNotifications.ts, adicionar:
Notifications.addNotificationResponseReceivedListener(async (response) => {
  const actionId = response.actionIdentifier;
  const data = response.notification.request.content.data;

  switch (actionId) {
    case 'MARK_DONE':
      if (data.taskId && data.coupleId) {
        await taskService.toggleTaskComplete(data.coupleId, data.taskId, userId, 'pending');
        haptics.success();
      }
      break;

    case 'SNOOZE_1H': {
      const snoozeDate = new Date(Date.now() + 60 * 60 * 1000);
      await Notifications.scheduleNotificationAsync({
        content: response.notification.request.content,
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: snoozeDate },
      });
      break;
    }

    case 'REACT':
      if (data.taskId && data.coupleId && data.completedByUserId) {
        await reactionService.sendReaction(
          data.coupleId, data.taskId, userId, data.completedByUserId, 'thanks'
        );
      }
      break;

    case 'VIEW':
      if (data.taskId) router.push(`/task/${data.taskId}`);
      break;

    case 'VIEW_STATS':
      router.push('/more/stats');
      break;
  }
});
```

---

## 6. Chart Library para Stats

### Instalação

```bash
npm install react-native-gifted-charts react-native-linear-gradient
```

Ou com Expo:
```bash
npx expo install expo-linear-gradient
npm install react-native-gifted-charts
```

### Fairness Pie Chart

```typescript
import { PieChart } from 'react-native-gifted-charts';

<PieChart
  data={[
    { value: myCompleted, color: colors.coral, text: t('common.you') },
    { value: partnerCompleted, color: colors.teal, text: partnerName },
  ]}
  donut
  innerRadius={45}
  radius={70}
  centerLabelComponent={() => (
    <View style={{ alignItems: 'center' }}>
      <Text variant="headlineSmall" style={{ fontWeight: '700' }}>
        {myCompleted + partnerCompleted}
      </Text>
      <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
        {t('stats.total')}
      </Text>
    </View>
  )}
/>
```

### Weekly Bar Chart

```typescript
import { BarChart } from 'react-native-gifted-charts';

const weekData = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom'].map((day, i) => ({
  value: myDailyCount[i] || 0,
  label: day,
  frontColor: colors.coral,
  spacing: 4,
  labelWidth: 30,
}));

<BarChart
  data={weekData}
  barWidth={18}
  spacing={8}
  roundedTop
  roundedBottom
  yAxisThickness={0}
  xAxisThickness={0}
  noOfSections={4}
  maxValue={Math.max(...weekData.map(d => d.value), 5)}
  isAnimated
  animationDuration={500}
/>
```

---

## Ordem de Implementação

| # | Feature | Tempo | Dependências |
|---|---------|-------|-------------|
| 1 | Notification categories + channels | 30 min | Nenhuma nova |
| 2 | Quiet hours | 20 min | Nenhuma nova |
| 3 | Thank you reactions (service + UI) | 1h | Nenhuma nova |
| 4 | Streak service + badge UI | 1h | Nenhuma nova |
| 5 | Confetti overlay | 30 min | `react-native-confetti-cannon` |
| 6 | Achievement definitions + service | 1h | Nenhuma nova |
| 7 | Notification action handlers | 45 min | Nenhuma nova |
| 8 | Stats charts | 1.5h | `react-native-gifted-charts` |

**Total**: ~7 horas para todo o sistema de gamificação e social
