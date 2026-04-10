import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Text, useTheme, TextInput, Button, Chip } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useEvents } from '@/src/hooks/useEvents';
import { useAuthStore, selectUser, selectPartner } from '@/src/stores/authStore';
import { DatePickerField } from '@/src/components/DatePickerField';
import { spacing, colors } from '@/src/theme';

const EVENT_COLORS = colors.eventPalette;

export default function NewEventScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const params = useLocalSearchParams<{ date?: string }>();
  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const { createEvent } = useEvents();

  const initialDate = params.date ? new Date(params.date) : new Date();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [eventDate, setEventDate] = useState<Date | null>(initialDate);
  const [time, setTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [color, setColor] = useState<string>(EVENT_COLORS[0]);
  const [assignedTo, setAssignedTo] = useState<string | undefined>(undefined);
  const [timeError, setTimeError] = useState('');

  const validateTimes = useCallback((): boolean => {
    const timeRe = /^([01]\d|2[0-3]):([0-5]\d)$/;
    if (time && !timeRe.test(time)) {
      setTimeError(t('calendar.invalidTime'));
      return false;
    }
    if (endTime && !timeRe.test(endTime)) {
      setTimeError(t('calendar.invalidTime'));
      return false;
    }
    if (time && endTime && timeRe.test(time) && timeRe.test(endTime) && endTime <= time) {
      setTimeError(t('calendar.endBeforeStart'));
      return false;
    }
    setTimeError('');
    return true;
  }, [time, endTime, t]);

  const handleCreate = useCallback(async () => {
    if (!title.trim() || !user || !eventDate) return;
    if (!validateTimes()) return;

    await createEvent.mutateAsync({
      coupleId: user.coupleId ?? '',
      title: title.trim(),
      date: eventDate,
      description: description.trim() || undefined,
      time: time || undefined,
      endTime: endTime || undefined,
      color,
      assignedTo,
      createdBy: user.id,
    });
    router.back();
  }, [
    title,
    description,
    eventDate,
    time,
    endTime,
    color,
    assignedTo,
    user,
    createEvent,
    router,
    validateTimes,
  ]);

  const userName = user?.displayName ?? t('assignment.me');
  const partnerName = partner?.displayName ?? t('assignment.partner');

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text
          variant="headlineMedium"
          style={{ color: theme.colors.onBackground, marginBottom: spacing.xl }}
        >
          {t('calendar.newEvent')}
        </Text>

        <TextInput
          mode="outlined"
          label={t('calendar.eventTitle')}
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />

        <TextInput
          mode="outlined"
          label={t('tasks.description')}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          style={styles.input}
        />

        <DatePickerField
          value={eventDate}
          onChange={setEventDate}
          placeholder={t('calendar.startDate')}
        />

        <View style={styles.timeRow}>
          <TextInput
            mode="outlined"
            label={t('calendar.startTime')}
            value={time}
            onChangeText={(v) => {
              setTime(v);
              if (timeError) setTimeError('');
            }}
            placeholder="HH:MM"
            keyboardType="numeric"
            maxLength={5}
            left={<TextInput.Icon icon="clock-outline" />}
            style={[styles.input, { flex: 1 }]}
            error={!!timeError}
          />
          <TextInput
            mode="outlined"
            label={t('calendar.endTime')}
            value={endTime}
            onChangeText={(v) => {
              setEndTime(v);
              if (timeError) setTimeError('');
            }}
            placeholder="HH:MM"
            keyboardType="numeric"
            maxLength={5}
            style={[styles.input, { flex: 1 }]}
            error={!!timeError}
          />
        </View>
        {timeError ? (
          <Text
            variant="bodySmall"
            style={{ color: colors.error, marginTop: -spacing.sm, marginBottom: spacing.sm }}
          >
            {timeError}
          </Text>
        ) : null}

        {/* Color picker */}
        <Text
          variant="titleSmall"
          style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.sm }}
        >
          {t('calendar.color')}
        </Text>
        <View style={styles.colorRow}>
          {EVENT_COLORS.map((c, i) => (
            <Pressable
              key={c}
              style={[
                styles.colorCircle,
                { backgroundColor: c },
                color === c && styles.colorSelected,
              ]}
              onPress={() => setColor(c)}
              accessibilityRole="button"
              accessibilityLabel={`${t('calendar.color')} ${i + 1}`}
              accessibilityState={{ selected: color === c }}
            />
          ))}
        </View>

        {/* Assignee */}
        <Text
          variant="titleSmall"
          style={{
            color: theme.colors.onSurfaceVariant,
            marginTop: spacing.lg,
            marginBottom: spacing.sm,
          }}
        >
          {t('assignment.whoDoesIt')}
        </Text>
        <View style={styles.chipRow}>
          <Chip selected={!assignedTo} onPress={() => setAssignedTo(undefined)}>
            {t('assignment.anyone')}
          </Chip>
          <Chip selected={assignedTo === user?.id} onPress={() => setAssignedTo(user?.id)}>
            {userName}
          </Chip>
          {partner && (
            <Chip selected={assignedTo === partner.id} onPress={() => setAssignedTo(partner.id)}>
              {partnerName}
            </Chip>
          )}
        </View>

        <Button
          mode="contained"
          onPress={handleCreate}
          loading={createEvent.isPending}
          disabled={!title.trim() || createEvent.isPending}
          style={styles.button}
          buttonColor={colors.primary}
        >
          {t('common.create')}
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    padding: spacing.xl,
    paddingBottom: spacing.scrollBottom,
  },
  input: { marginBottom: spacing.md },
  timeRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  colorRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  colorCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  colorSelected: {
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  button: {
    marginTop: spacing.xl,
    borderRadius: 12,
  },
});
