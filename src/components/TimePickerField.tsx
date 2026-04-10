import React, { useState } from 'react';
import { View, Platform } from 'react-native';
import { Button, IconButton, useTheme } from 'react-native-paper';
import { colors, spacing } from '@/src/theme';

interface TimePickerFieldProps {
  value: string | null; // "HH:mm" or null
  onChange: (time: string | null) => void;
  placeholder: string;
}

function formatTimeDisplay(time: string): string {
  return time; // Already "HH:mm"
}

function timeToDate(time: string): Date {
  const [h, m] = time.split(':').map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}

function dateToTime(date: Date): string {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

export function TimePickerField({ value, onChange, placeholder }: TimePickerFieldProps) {
  const theme = useTheme();
  const [showPicker, setShowPicker] = useState(false);

  if (Platform.OS === 'web') {
    return (
      <View
        style={{
          flexDirection: 'row',
          gap: spacing.sm,
          alignItems: 'center',
          marginBottom: spacing.lg,
        }}
      >
        <input
          type="time"
          value={value ?? ''}
          onChange={(e) => {
            const val = e.target.value;
            if (!val) {
              onChange(null);
              return;
            }
            onChange(val);
          }}
          style={{
            flex: 1,
            height: 48,
            fontSize: 16,
            padding: '0 12px',
            borderRadius: 8,
            border: `1px solid ${theme.colors.outline}`,
            backgroundColor: 'transparent',
            color: theme.colors.onSurface,
            fontFamily: 'inherit',
          }}
        />
        {value ? <IconButton icon="close" size={20} onPress={() => onChange(null)} /> : null}
      </View>
    );
  }

  // Native (iOS / Android)
  const DateTimePicker = require('@react-native-community/datetimepicker').default;

  return (
    <View>
      <View
        style={{
          flexDirection: 'row',
          gap: spacing.sm,
          alignItems: 'center',
          marginBottom: spacing.lg,
        }}
      >
        <Button
          mode="outlined"
          icon="clock-outline"
          onPress={() => {
            if (!value) onChange('12:00');
            setShowPicker(true);
          }}
          style={{ flex: 1 }}
          textColor={theme.colors.onSurface}
        >
          {value ? formatTimeDisplay(value) : placeholder}
        </Button>
        {value ? (
          <IconButton
            icon="close"
            size={20}
            onPress={() => {
              onChange(null);
              setShowPicker(false);
            }}
          />
        ) : null}
      </View>
      {showPicker && value && (
        <DateTimePicker
          value={timeToDate(value)}
          mode="time"
          is24Hour
          display={Platform.OS === 'ios' ? 'compact' : 'spinner'}
          onChange={(_event: unknown, date?: Date) => {
            if (Platform.OS !== 'ios') setShowPicker(false);
            if (date) onChange(dateToTime(date));
          }}
          accentColor={colors.primary}
        />
      )}
    </View>
  );
}
