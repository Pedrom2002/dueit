import React, { useCallback } from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Text, Chip, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '@/src/theme';
import {
  RECURRENCE_PRESETS,
  DAY_KEYS,
  type RecurrencePreset,
  type CustomFrequency,
} from '@/src/utils/taskFormHelpers';

interface RecurrenceSelectorProps {
  recurrencePreset: RecurrencePreset;
  setRecurrencePreset: (val: RecurrencePreset) => void;
  customDays: number[];
  setCustomDays: React.Dispatch<React.SetStateAction<number[]>>;
  customFrequency: CustomFrequency;
  setCustomFrequency: (val: CustomFrequency) => void;
}

export function RecurrenceSelector({
  recurrencePreset,
  setRecurrencePreset,
  customDays,
  setCustomDays,
  customFrequency,
  setCustomFrequency,
}: RecurrenceSelectorProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const toggleCustomDay = useCallback(
    (day: number) => {
      setCustomDays((prev) =>
        prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort(),
      );
    },
    [setCustomDays],
  );

  return (
    <>
      <Text
        variant="titleSmall"
        style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
      >
        {t('recurrence.title')}
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
        {RECURRENCE_PRESETS.map((preset) => (
          <Chip
            key={preset.value}
            selected={recurrencePreset === preset.value}
            onPress={() => setRecurrencePreset(preset.value)}
            icon={preset.icon}
            style={[
              styles.chip,
              recurrencePreset === preset.value ? { backgroundColor: colors.primary + '20' } : {},
            ]}
            textStyle={recurrencePreset === preset.value ? { color: colors.primary } : {}}
            showSelectedCheck={false}
            accessibilityRole="button"
            accessibilityState={{ selected: recurrencePreset === preset.value }}
          >
            {t(preset.label)}
          </Chip>
        ))}
      </ScrollView>

      {recurrencePreset === 'custom' ? (
        <View style={styles.customDaysContainer}>
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.sm }}
          >
            {t('recurrence.selectFrequency')}
          </Text>
          <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md }}>
            {(
              [
                ['daily', 'recurrence.daily'],
                ['weekly', 'recurrence.weekly'],
                ['monthly', 'recurrence.monthly'],
              ] as const
            ).map(([freq, labelKey]) => (
              <Chip
                key={freq}
                selected={customFrequency === freq}
                onPress={() => setCustomFrequency(freq)}
                style={[
                  styles.chip,
                  customFrequency === freq ? { backgroundColor: colors.primary + '20' } : {},
                ]}
                textStyle={customFrequency === freq ? { color: colors.primary } : {}}
                showSelectedCheck={false}
              >
                {t(labelKey)}
              </Chip>
            ))}
          </View>
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.sm }}
          >
            {t('recurrence.selectDays')}
          </Text>
          <View style={styles.daysRow}>
            {DAY_KEYS.map((dayKey, index) => {
              const isSelected = customDays.includes(index);
              return (
                <Pressable
                  key={dayKey}
                  onPress={() => toggleCustomDay(index)}
                  style={[
                    styles.dayButton,
                    {
                      backgroundColor: isSelected ? colors.primary : theme.colors.surfaceVariant,
                      borderColor: isSelected ? colors.primary : theme.colors.outline,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  accessibilityLabel={t(`recurrence.days.${dayKey}`)}
                >
                  <Text
                    variant="labelSmall"
                    style={{
                      color: isSelected ? '#FFFFFF' : theme.colors.onSurface,
                      fontWeight: '600',
                    }}
                  >
                    {t(`recurrence.days.${dayKey}`)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          {customDays.length === 0 && (
            <Text variant="bodySmall" style={{ color: colors.warning, marginTop: spacing.xs }}>
              {t('recurrence.selectAtLeastOneDay')}
            </Text>
          )}
        </View>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  chipsRow: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  chip: {
    marginRight: spacing.sm,
  },
  customDaysContainer: {
    marginBottom: spacing.lg,
  },
  daysRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  dayButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
});
