import React, { useCallback, useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { spacing } from '@/src/theme';
import type { Task, CalendarEvent } from '@/src/types';

export interface UpcomingDay {
  date: Date;
  key: string;
  tasks: Task[];
  events: CalendarEvent[];
}

interface UpcomingDaysSectionProps {
  days: UpcomingDay[];
  tomorrow: Date;
  onTaskPress: (task: Task) => void;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function UpcomingDaysSection({ days, tomorrow, onTaskPress }: UpcomingDaysSectionProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const [expandedDays, setExpandedDays] = useState<Set<string>>(new Set());

  const formatDayLabel = useCallback(
    (date: Date) => {
      if (isSameDay(date, tomorrow)) return t('home.tomorrow');
      const weekdayKeys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;
      const dayOfWeek = date.getDay();
      const weekdayName = t(`home.weekdays.${weekdayKeys[dayOfWeek]}`);
      const dayNum = date.getDate();
      const monthNum = date.getMonth() + 1;
      return `${weekdayName}, ${dayNum}/${monthNum}`;
    },
    [tomorrow, t],
  );

  const totalItems = days.reduce((sum, d) => sum + d.tasks.length, 0);

  if (days.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Pressable style={styles.header} onPress={() => setExpanded(!expanded)}>
          <MaterialCommunityIcons
            name="calendar-arrow-right"
            size={20}
            color={theme.colors.onSurfaceVariant}
          />
          <Text
            variant="titleSmall"
            style={{ color: theme.colors.onSurface, flex: 1, marginLeft: spacing.sm }}
          >
            {t('home.upcoming')}
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {t('home.upcomingSummary', { count: totalItems })}
          </Text>
          <MaterialCommunityIcons
            name={expanded ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={theme.colors.onSurfaceVariant}
            style={{ marginLeft: spacing.xs }}
          />
        </Pressable>

        {expanded && (
          <View style={styles.content}>
            {days.map((day) => {
              const isDayExpanded = expandedDays.has(day.key);
              const itemCount = day.tasks.length + day.events.length;
              return (
                <View key={day.key}>
                  <Pressable
                    style={styles.dayRow}
                    onPress={() =>
                      setExpandedDays((prev) => {
                        const next = new Set(prev);
                        if (next.has(day.key)) next.delete(day.key);
                        else next.add(day.key);
                        return next;
                      })
                    }
                  >
                    <MaterialCommunityIcons
                      name={isDayExpanded ? 'chevron-down' : 'chevron-right'}
                      size={18}
                      color={theme.colors.onSurfaceVariant}
                    />
                    <Text
                      variant="labelLarge"
                      style={{ color: theme.colors.onSurface, flex: 1, marginLeft: spacing.xs }}
                    >
                      {formatDayLabel(day.date)}
                    </Text>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                      {t('home.upcomingSummary', { count: itemCount })}
                    </Text>
                  </Pressable>

                  {isDayExpanded && (
                    <View style={styles.dayContent}>
                      {day.events.map((event) => (
                        <View key={event.id} style={styles.item}>
                          <View style={[styles.dot, { backgroundColor: event.color }]} />
                          <Text
                            variant="bodyMedium"
                            style={{ color: theme.colors.onSurface, flex: 1 }}
                            numberOfLines={1}
                          >
                            {event.title}
                          </Text>
                          {event.time ? (
                            <Text
                              variant="bodySmall"
                              style={{ color: theme.colors.onSurfaceVariant }}
                            >
                              {event.time}
                            </Text>
                          ) : null}
                        </View>
                      ))}
                      {day.tasks.map((task) => (
                        <Pressable
                          key={`${task.id}-${day.key}`}
                          style={styles.item}
                          onPress={() => onTaskPress(task)}
                        >
                          <MaterialCommunityIcons
                            name="checkbox-blank-outline"
                            size={16}
                            color={theme.colors.onSurfaceVariant}
                          />
                          <Text
                            variant="bodyMedium"
                            style={{
                              color: theme.colors.onSurface,
                              flex: 1,
                              marginLeft: spacing.xs,
                            }}
                            numberOfLines={1}
                          >
                            {task.title}
                          </Text>
                          {task.dueTime ? (
                            <Text
                              variant="bodySmall"
                              style={{
                                color: theme.colors.onSurfaceVariant,
                                marginRight: spacing.xs,
                              }}
                            >
                              {task.dueTime}
                            </Text>
                          ) : null}
                          <MaterialCommunityIcons
                            name="chevron-right"
                            size={16}
                            color={theme.colors.onSurfaceVariant}
                          />
                        </Pressable>
                      ))}
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  card: {
    marginHorizontal: spacing.lg,
    borderRadius: 14,
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  dayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  dayContent: {
    paddingLeft: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
