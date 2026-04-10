import React, { useState, useMemo, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Text, useTheme, FAB, IconButton, Card } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useRouter, type Href } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEvents } from '@/src/hooks/useEvents';
import { useTasks } from '@/src/hooks/useTasks';
import { spacing, colors } from '@/src/theme';

const WEEKDAYS_PT = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const WEEKDAYS_EN = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function CalendarScreen() {
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { events } = useEvents();
  const { tasks } = useTasks();

  const today = useMemo(() => new Date(), []);
  const [currentMonth, setCurrentMonth] = useState(() => today.getMonth());
  const [currentYear, setCurrentYear] = useState(() => today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<Date>(() => today);

  const weekdays = i18n.language === 'pt' ? WEEKDAYS_PT : WEEKDAYS_EN;

  const monthName = useMemo(() => {
    return new Date(currentYear, currentMonth).toLocaleDateString(i18n.language, {
      month: 'long',
      year: 'numeric',
    });
  }, [currentYear, currentMonth, i18n.language]);

  // Build calendar grid
  const calendarDays = useMemo(() => {
    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
    const days: (number | null)[] = [];

    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);

    return days;
  }, [currentYear, currentMonth]);

  // Dots: events + tasks with due dates in this month
  const dotMap = useMemo(() => {
    const map = new Map<number, { hasEvent: boolean; hasTask: boolean }>();

    events.forEach((e) => {
      const d = e.date;
      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
        const existing = map.get(d.getDate()) ?? { hasEvent: false, hasTask: false };
        existing.hasEvent = true;
        map.set(d.getDate(), existing);
      }
    });

    tasks.forEach((tk) => {
      if (tk.dueDate) {
        const d = tk.dueDate;
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
          const existing = map.get(d.getDate()) ?? { hasEvent: false, hasTask: false };
          existing.hasTask = true;
          map.set(d.getDate(), existing);
        }
      }
    });

    return map;
  }, [events, tasks, currentMonth, currentYear]);

  // Items for selected day
  const selectedDayItems = useMemo(() => {
    const dayEvents = events.filter((e) => isSameDay(e.date, selectedDate));
    const dayTasks = tasks.filter((tk) => tk.dueDate && isSameDay(tk.dueDate, selectedDate));
    return { events: dayEvents, tasks: dayTasks };
  }, [events, tasks, selectedDate]);

  const goToPrevMonth = useCallback(() => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  }, [currentMonth]);

  const goToNextMonth = useCallback(() => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  }, [currentMonth]);

  const goToToday = useCallback(() => {
    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
    setSelectedDate(today);
  }, [today]);

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Month header */}
        <View style={styles.monthHeader}>
          <IconButton icon="chevron-left" onPress={goToPrevMonth} />
          <Pressable onPress={goToToday}>
            <Text
              variant="titleLarge"
              style={{ color: theme.colors.onBackground, textTransform: 'capitalize' }}
            >
              {monthName}
            </Text>
          </Pressable>
          <IconButton icon="chevron-right" onPress={goToNextMonth} />
        </View>

        {/* Weekday headers */}
        <View style={styles.weekRow}>
          {weekdays.map((d, i) => (
            <Text
              key={i}
              variant="labelMedium"
              style={[styles.weekCell, { color: theme.colors.onSurfaceVariant }]}
            >
              {d}
            </Text>
          ))}
        </View>

        {/* Calendar grid */}
        <View style={styles.grid}>
          {calendarDays.map((day, idx) => {
            if (day === null) {
              return <View key={`empty-${idx}`} style={styles.dayCell} />;
            }
            const dateObj = new Date(currentYear, currentMonth, day);
            const isToday = isSameDay(dateObj, today);
            const isSelected = isSameDay(dateObj, selectedDate);
            const dots = dotMap.get(day);

            return (
              <Pressable
                key={day}
                style={[
                  styles.dayCell,
                  isSelected && { backgroundColor: colors.primary + '20', borderRadius: 20 },
                ]}
                onPress={() => setSelectedDate(dateObj)}
              >
                <Text
                  variant="bodyMedium"
                  style={[
                    styles.dayText,
                    { color: theme.colors.onSurface },
                    isToday && { color: colors.primary, fontWeight: '700' },
                    isSelected && { fontWeight: '700' },
                  ]}
                >
                  {day}
                </Text>
                <View style={styles.dotRow}>
                  {dots?.hasEvent && (
                    <View style={[styles.dot, { backgroundColor: colors.primary }]} />
                  )}
                  {dots?.hasTask && (
                    <View style={[styles.dot, { backgroundColor: colors.secondary }]} />
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Selected day events and tasks */}
        <View style={styles.dayDetail}>
          <Text
            variant="titleMedium"
            style={{ color: theme.colors.onBackground, marginBottom: spacing.md }}
          >
            {selectedDate.toLocaleDateString(i18n.language, {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </Text>

          {selectedDayItems.events.map((event) => (
            <Card
              key={event.id}
              style={[styles.eventCard, { borderLeftColor: event.color }]}
              mode="elevated"
            >
              <Card.Content style={styles.eventContent}>
                <View style={[styles.colorDot, { backgroundColor: event.color }]} />
                <View style={{ flex: 1 }}>
                  <Text variant="titleSmall" style={{ color: theme.colors.onSurface }}>
                    {event.title}
                  </Text>
                  {event.time && (
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                      {event.time}
                      {event.endTime ? ` - ${event.endTime}` : ''}
                    </Text>
                  )}
                </View>
              </Card.Content>
            </Card>
          ))}

          {selectedDayItems.tasks.map((task) => (
            <Card
              key={task.id}
              style={[styles.eventCard, { borderLeftColor: colors.secondary }]}
              mode="elevated"
            >
              <Card.Content style={styles.eventContent}>
                <MaterialCommunityIcons
                  name={task.status === 'completed' ? 'checkbox-marked' : 'checkbox-blank-outline'}
                  size={20}
                  color={colors.secondary}
                />
                <Text
                  variant="bodyMedium"
                  style={{
                    color: theme.colors.onSurface,
                    marginLeft: spacing.sm,
                    textDecorationLine: task.status === 'completed' ? 'line-through' : 'none',
                  }}
                >
                  {task.title}
                </Text>
              </Card.Content>
            </Card>
          ))}

          {selectedDayItems.events.length === 0 && selectedDayItems.tasks.length === 0 && (
            <Text
              variant="bodyMedium"
              style={{
                color: theme.colors.onSurfaceVariant,
                textAlign: 'center',
                marginTop: spacing.xl,
              }}
            >
              {t('calendar.noEvents')}
            </Text>
          )}
        </View>
      </ScrollView>

      <FAB
        icon="plus"
        onPress={() => router.push(`/more/event/new?date=${selectedDate.toISOString()}` as Href)}
        style={[styles.fab, { backgroundColor: colors.primary }]}
        color="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingBottom: spacing.scrollBottom },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  weekRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.xs,
  },
  weekCell: {
    flex: 1,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.sm,
  },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayText: {
    textAlign: 'center',
  },
  dotRow: {
    flexDirection: 'row',
    gap: 3,
    marginTop: 2,
    height: 6,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  dayDetail: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  eventCard: {
    marginBottom: spacing.sm,
    borderLeftWidth: 4,
    borderRadius: 12,
  },
  eventContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: spacing.md,
  },
  fab: {
    position: 'absolute',
    right: spacing.xl,
    bottom: spacing.xl,
    borderRadius: 28,
  },
});
