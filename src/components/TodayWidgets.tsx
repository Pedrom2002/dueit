import React from 'react';
import { View, StyleSheet, Pressable, FlatList } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { FadingEdgeScrollView } from '@/src/components/FadingEdgeScrollView';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';
import type { CalendarEvent, SharedNote } from '@/src/types';

const EVENT_CARD_WIDTH = 180;
const NOTE_CARD_WIDTH = 160;

// === Events Today ===
interface TodayEventsListProps {
  events: CalendarEvent[];
  userId?: string;
  userName: string;
  partnerName: string;
  onEventPress: () => void;
}

export function TodayEventsList({
  events,
  userId,
  userName,
  partnerName,
  onEventPress,
}: TodayEventsListProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  if (events.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text
        variant="titleSmall"
        style={[styles.sectionTitle, { color: theme.colors.onSurfaceVariant }]}
      >
        {t('home.eventsToday')}
      </Text>
      <FadingEdgeScrollView>
        <FlatList
          horizontal
          data={events}
          keyExtractor={(e) => e.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          getItemLayout={(_data, index) => ({
            length: EVENT_CARD_WIDTH,
            offset: (EVENT_CARD_WIDTH + spacing.sm) * index,
            index,
          })}
          renderItem={({ item: event }) => (
            <Pressable
              style={({ pressed }) => [
                styles.eventCard,
                {
                  backgroundColor: theme.colors.surface,
                  borderLeftColor: event.color,
                  borderColor: theme.colors.outlineVariant,
                },
                pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
              ]}
              onPress={onEventPress}
            >
              <Text
                variant="titleSmall"
                style={{ color: theme.colors.onSurface }}
                numberOfLines={1}
              >
                {event.title}
              </Text>
              {event.time ? (
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {event.time}
                  {event.endTime ? ` - ${event.endTime}` : ''}
                </Text>
              ) : (
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('calendar.allDay')}
                </Text>
              )}
              {event.assignedTo ? (
                <Text
                  variant="labelSmall"
                  style={{ color: event.assignedTo === userId ? colors.primary : colors.secondary }}
                >
                  {event.assignedTo === userId ? userName : partnerName}
                </Text>
              ) : null}
            </Pressable>
          )}
        />
      </FadingEdgeScrollView>
    </View>
  );
}

// === Shopping Reminder ===
interface ShoppingReminderProps {
  items: { name: string }[];
  onPress: () => void;
}

export function ShoppingReminder({ items, onPress }: ShoppingReminderProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  if (items.length === 0) return null;

  return (
    <View style={styles.section}>
      <Pressable
        style={({ pressed }) => [
          styles.reminderCard,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.outlineVariant,
          },
          pressed && { opacity: 0.85, transform: [{ scale: 0.99 }] },
        ]}
        onPress={onPress}
      >
        <View style={[styles.widgetIcon, { backgroundColor: colors.amber + '15' }]}>
          <MaterialCommunityIcons name="cart-outline" size={22} color={colors.amber} />
        </View>
        <View style={{ flex: 1 }}>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface }}>
            {t('home.shoppingReminder')}
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {t('home.itemsToBuy', { count: items.length })}
          </Text>
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant }}
            numberOfLines={1}
          >
            {items
              .slice(0, 3)
              .map((i) => i.name)
              .join(', ')}
            {items.length > 3 ? '...' : ''}
          </Text>
        </View>
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={theme.colors.onSurfaceVariant}
        />
      </Pressable>
    </View>
  );
}

// === Pinned Notes ===
interface PinnedNotesListProps {
  notes: SharedNote[];
  onNotePress: (noteId: string) => void;
}

export function PinnedNotesList({ notes, onNotePress }: PinnedNotesListProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  if (notes.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text
        variant="titleSmall"
        style={[styles.sectionTitle, { color: theme.colors.onSurfaceVariant }]}
      >
        {t('home.pinnedNotes')}
      </Text>
      <FadingEdgeScrollView>
        <FlatList
          horizontal
          data={notes}
          keyExtractor={(n) => n.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          getItemLayout={(_data, index) => ({
            length: NOTE_CARD_WIDTH,
            offset: (NOTE_CARD_WIDTH + spacing.sm) * index,
            index,
          })}
          renderItem={({ item: note }) => (
            <Pressable
              style={({ pressed }) => [
                styles.noteCard,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.outlineVariant,
                },
                pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
              ]}
              onPress={() => onNotePress(note.id)}
            >
              <MaterialCommunityIcons name="pin" size={14} color={colors.primary} />
              <Text
                variant="titleSmall"
                style={{ color: theme.colors.onSurface, marginTop: spacing.xs }}
                numberOfLines={1}
              >
                {note.title || t('notes.newNote')}
              </Text>
              {note.content ? (
                <Text
                  variant="bodySmall"
                  style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}
                  numberOfLines={2}
                >
                  {note.content}
                </Text>
              ) : null}
            </Pressable>
          )}
        />
      </FadingEdgeScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    fontWeight: '600',
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  eventCard: {
    width: EVENT_CARD_WIDTH,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    borderWidth: 1,
    ...elevation.sm,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    gap: spacing.md,
    ...elevation.sm,
  },
  widgetIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noteCard: {
    width: NOTE_CARD_WIDTH,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    ...elevation.sm,
  },
});
