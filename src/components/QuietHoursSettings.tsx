import React, { useCallback, useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { List, Switch, Text, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import {
  getQuietHoursConfig,
  setQuietHoursConfig,
  type QuietHoursConfig,
} from '@/src/utils/quietHours';
import { colors, spacing } from '@/src/theme';

function formatTime(hour: number, minute: number): string {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

function hoursMinutesToDate(hour: number, minute: number): Date {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  return d;
}

type PickerTarget = 'start' | 'end' | null;

export function QuietHoursSettings() {
  const theme = useTheme();
  const { t } = useTranslation();
  const [config, setConfig] = useState<QuietHoursConfig>(getQuietHoursConfig);
  const [activePicker, setActivePicker] = useState<PickerTarget>(null);

  const persist = useCallback((next: QuietHoursConfig) => {
    setConfig(next);
    setQuietHoursConfig(next);
  }, []);

  const handleToggle = useCallback(() => {
    persist({ ...config, enabled: !config.enabled });
  }, [config, persist]);

  const handleTimeChange = useCallback(
    (_event: unknown, date?: Date) => {
      if (Platform.OS !== 'ios') setActivePicker(null);
      if (!date || !activePicker) return;
      const hour = date.getHours();
      const minute = date.getMinutes();
      if (activePicker === 'start') {
        persist({ ...config, startHour: hour, startMinute: minute });
      } else {
        persist({ ...config, endHour: hour, endMinute: minute });
      }
    },
    [activePicker, config, persist],
  );

  const startStr = formatTime(config.startHour, config.startMinute);
  const endStr = formatTime(config.endHour, config.endMinute);
  const sameTime = config.startHour === config.endHour && config.startMinute === config.endMinute;

  const pickerDate =
    activePicker === 'start'
      ? hoursMinutesToDate(config.startHour, config.startMinute)
      : hoursMinutesToDate(config.endHour, config.endMinute);

  // Lazy require to avoid bundling on web
  const DateTimePicker =
    Platform.OS !== 'web' ? require('@react-native-community/datetimepicker').default : null;

  return (
    <View>
      <List.Item
        title={t('quietHours.title')}
        description={
          config.enabled
            ? t('quietHours.preview', { start: startStr, end: endStr })
            : t('quietHours.subtitle')
        }
        left={(props) => <List.Icon {...props} icon="moon-waning-crescent" />}
        right={() => (
          <Switch
            value={config.enabled}
            onValueChange={handleToggle}
            color={colors.primary}
            accessibilityLabel={t('quietHours.toggle')}
            accessibilityRole="switch"
          />
        )}
        accessibilityLabel={`${t('quietHours.title')}: ${config.enabled ? t('quietHours.enabled') : t('quietHours.disabled')}`}
        accessibilityRole="button"
      />

      {config.enabled && (
        <View style={styles.timeRow}>
          <List.Item
            title={t('quietHours.startTime')}
            description={startStr}
            left={(props) => <List.Icon {...props} icon="clock-start" />}
            onPress={() => setActivePicker('start')}
            style={styles.timeItem}
            accessibilityLabel={`${t('quietHours.startTime')}: ${startStr}`}
            accessibilityHint={t('accessibility.tapToChange')}
            accessibilityRole="button"
          />
          <List.Item
            title={t('quietHours.endTime')}
            description={endStr}
            left={(props) => <List.Icon {...props} icon="clock-end" />}
            onPress={() => setActivePicker('end')}
            style={styles.timeItem}
            accessibilityLabel={`${t('quietHours.endTime')}: ${endStr}`}
            accessibilityHint={t('accessibility.tapToChange')}
            accessibilityRole="button"
          />
        </View>
      )}

      {config.enabled && sameTime && (
        <Text variant="bodySmall" style={[styles.warning, { color: theme.colors.error }]}>
          {t('quietHours.sameTimeWarning')}
        </Text>
      )}

      {activePicker && DateTimePicker && (
        <DateTimePicker
          value={pickerDate}
          mode="time"
          is24Hour
          display={Platform.OS === 'ios' ? 'compact' : 'spinner'}
          onChange={handleTimeChange}
          accentColor={colors.primary}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  timeRow: {
    paddingLeft: spacing.xl,
  },
  timeItem: {
    paddingVertical: spacing.xs,
  },
  warning: {
    paddingHorizontal: spacing.xl + spacing.lg,
    paddingBottom: spacing.sm,
  },
});
