import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, useTheme, TextInput, IconButton, Chip, Menu } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useNotes } from '@/src/hooks/useNotes';
import { useAuthStore, selectUser } from '@/src/stores/authStore';
import { spacing, colors } from '@/src/theme';
import type { NoteCategory } from '@/src/types';

const NOTE_CATEGORIES: NoteCategory[] = [
  'general',
  'passwords',
  'contacts',
  'insurance',
  'medical',
  'financial',
  'household',
  'travel',
  'other',
];

const CATEGORY_COLORS: Record<NoteCategory, string> = {
  general: '#8B8B9E',
  passwords: '#E85A5A',
  contacts: '#3A7FA8',
  insurance: '#4CAF7A',
  medical: '#C75639',
  financial: '#F5A623',
  household: '#F0A050',
  travel: '#6B7FD7',
  other: '#8B8B9E',
};

export default function NoteDetailScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const user = useAuthStore(selectUser);
  const { notes, updateNote, removeNote } = useNotes();

  const note = notes.find((n) => n.id === id);
  const [title, setTitle] = useState(note?.title ?? '');
  const [content, setContent] = useState(note?.content ?? '');
  const [category, setCategory] = useState<NoteCategory>(note?.category ?? 'general');
  const [pinned, setPinned] = useState(note?.pinned ?? false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [dirty, setDirty] = useState(false);

  // Sync from server if note data changes externally
  useEffect(() => {
    if (note && !dirty) {
      setTitle(note.title);
      setContent(note.content);
      setCategory(note.category);
      setPinned(note.pinned);
    }
  }, [note, dirty]);

  const handleSave = useCallback(() => {
    if (!id || !user) return;
    updateNote.mutate({
      noteId: id,
      updates: { title, content, category, pinned, updatedBy: user.id },
    });
    setDirty(false);
  }, [id, user, title, content, category, pinned, updateNote]);

  // Keep a ref of latest values for unmount auto-save (avoids re-running effect on every change)
  const latestRef = useRef({ dirty, id, user, title, content, category, pinned });
  latestRef.current = { dirty, id, user, title, content, category, pinned };

  // Auto-save on unmount only
  useEffect(() => {
    return () => {
      const {
        dirty: d,
        id: noteId,
        user: u,
        title: t,
        content: c,
        category: cat,
        pinned: p,
      } = latestRef.current;
      if (d && noteId && u) {
        updateNote.mutate({
          noteId,
          updates: { title: t, content: c, category: cat, pinned: p, updatedBy: u.id },
        });
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = useCallback(() => {
    Alert.alert(t('notes.deleteNote'), t('notes.deleteConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: () => {
          removeNote.mutate(id!);
          router.back();
        },
      },
    ]);
  }, [id, removeNote, router, t]);

  const markDirty = useCallback(() => setDirty(true), []);

  if (!note && notes.length > 0) {
    return (
      <View style={[styles.screen, styles.center, { backgroundColor: theme.colors.background }]}>
        <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>
          {t('common.notFound')}
        </Text>
      </View>
    );
  }

  const catColor = CATEGORY_COLORS[category];

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      {/* Toolbar */}
      <View style={[styles.toolbar, { borderBottomColor: theme.colors.outlineVariant }]}>
        {dirty ? (
          <View style={[styles.statusBadge, { backgroundColor: colors.warning + '18' }]}>
            <View style={[styles.statusDot, { backgroundColor: colors.warning }]} />
            <Text variant="labelSmall" style={{ color: colors.warning }}>
              {t('notes.unsavedChanges')}
            </Text>
          </View>
        ) : note ? (
          <View style={[styles.statusBadge, { backgroundColor: colors.success + '18' }]}>
            <View style={[styles.statusDot, { backgroundColor: colors.success }]} />
            <Text variant="labelSmall" style={{ color: colors.success }}>
              {t('notes.saved')}
            </Text>
          </View>
        ) : (
          <View />
        )}
        <View style={{ flex: 1 }} />
        <IconButton
          icon={pinned ? 'pin' : 'pin-outline'}
          onPress={() => {
            setPinned(!pinned);
            markDirty();
          }}
          iconColor={pinned ? colors.primary : theme.colors.onSurfaceVariant}
          size={20}
        />
        <IconButton
          icon="content-save"
          onPress={handleSave}
          iconColor={dirty ? colors.primary : theme.colors.onSurfaceVariant}
          size={20}
        />
        <Menu
          visible={menuVisible}
          onDismiss={() => setMenuVisible(false)}
          anchor={
            <IconButton icon="dots-vertical" onPress={() => setMenuVisible(true)} size={20} />
          }
        >
          <Menu.Item
            onPress={() => {
              setMenuVisible(false);
              handleDelete();
            }}
            title={t('notes.deleteNote')}
            leadingIcon="delete"
          />
        </Menu>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
      >
        {/* Title */}
        <TextInput
          mode="flat"
          placeholder={t('notes.noteTitle')}
          value={title}
          onChangeText={(v) => {
            setTitle(v);
            markDirty();
          }}
          style={[styles.titleInput, { color: theme.colors.onSurface }]}
          underlineColor="transparent"
          activeUnderlineColor="transparent"
        />

        {/* Category chips */}
        <View style={styles.chipRow}>
          {NOTE_CATEGORIES.map((cat) => {
            const isSelected = category === cat;
            const chipCol = CATEGORY_COLORS[cat];
            return (
              <Chip
                key={cat}
                selected={isSelected}
                onPress={() => {
                  setCategory(cat);
                  markDirty();
                }}
                compact
                style={[styles.chip, isSelected && { backgroundColor: chipCol + '20' }]}
                textStyle={[{ fontSize: 12 }, isSelected ? { color: chipCol } : undefined]}
                showSelectedCheck={false}
              >
                {t(`notes.${cat}`)}
              </Chip>
            );
          })}
        </View>

        {/* Accent divider */}
        <View style={[styles.divider, { backgroundColor: catColor + '40' }]} />

        {/* Content */}
        <TextInput
          mode="flat"
          placeholder={t('notes.noteContent')}
          value={content}
          onChangeText={(v) => {
            setContent(v);
            markDirty();
          }}
          multiline
          style={styles.contentInput}
          underlineColor="transparent"
          activeUnderlineColor="transparent"
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { justifyContent: 'center', alignItems: 'center' },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 6,
    marginLeft: spacing.sm,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.scrollBottom,
  },
  titleInput: {
    fontSize: 22,
    fontWeight: '600',
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginVertical: spacing.sm,
    alignItems: 'center',
  },
  chip: {
    borderRadius: 16,
    height: 32,
  },
  divider: {
    height: 2,
    borderRadius: 1,
    marginBottom: spacing.md,
  },
  contentInput: {
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    minHeight: 300,
    textAlignVertical: 'top',
  },
});
