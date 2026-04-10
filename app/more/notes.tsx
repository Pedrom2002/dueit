import React, { useState, useCallback, useMemo } from 'react';
import { View, StyleSheet, FlatList, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Text, useTheme, Searchbar, FAB, Chip } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useRouter, type Href } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNotes } from '@/src/hooks/useNotes';
import { useAuthStore, selectUser } from '@/src/stores/authStore';
import { spacing, colors } from '@/src/theme';
import type { NoteCategory, SharedNote } from '@/src/types';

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

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];
const CATEGORY_ICONS: Record<NoteCategory, IconName> = {
  general: 'note-text-outline',
  passwords: 'lock-outline',
  contacts: 'account-group-outline',
  insurance: 'shield-check-outline',
  medical: 'medical-bag',
  financial: 'cash-multiple',
  household: 'home-outline',
  travel: 'airplane',
  other: 'dots-horizontal',
};

const CATEGORY_COLORS = colors.noteCategories;

export default function NotesListScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const user = useAuthStore(selectUser);
  const { notes, createNote } = useNotes();

  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState<NoteCategory | 'all'>('all');

  const filtered = useMemo(() => {
    let result = [...notes];
    if (filterCategory !== 'all') {
      result = result.filter((n) => n.category === filterCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (n) => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q),
      );
    }
    // Pinned first, then by updatedAt desc
    result.sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return b.updatedAt.getTime() - a.updatedAt.getTime();
    });
    return result;
  }, [notes, search, filterCategory]);

  const handleCreate = useCallback(async () => {
    if (!user) return;
    const id = await createNote.mutateAsync({
      coupleId: user.coupleId ?? '',
      title: '',
      content: '',
      category: 'general',
      pinned: false,
      createdBy: user.id,
      updatedBy: user.id,
    });
    router.push(`/more/note/${id}` as Href);
  }, [user, createNote, router]);

  const formatDate = useCallback(
    (date: Date) => {
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      if (diffDays === 0) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
      if (diffDays === 1) return t('common.yesterday');
      if (diffDays < 7) return `${diffDays}d`;
      return date.toLocaleDateString([], { day: 'numeric', month: 'short' });
    },
    [t],
  );

  const renderNote = useCallback(
    ({ item }: { item: SharedNote }) => {
      const catColor = CATEGORY_COLORS[item.category];
      return (
        <Pressable
          style={[styles.noteCard, { backgroundColor: theme.colors.surface }]}
          onPress={() => router.push(`/more/note/${item.id}` as Href)}
          android_ripple={{ color: catColor + '15' }}
          accessibilityRole="button"
        >
          {/* Left accent bar */}
          <View style={[styles.accentBar, { backgroundColor: catColor }]} />

          <View style={styles.noteBody}>
            {/* Header row: icon + category + pin + date */}
            <View style={styles.noteHeader}>
              <View style={[styles.categoryBadge, { backgroundColor: catColor + '18' }]}>
                <MaterialCommunityIcons
                  name={CATEGORY_ICONS[item.category]}
                  size={14}
                  color={catColor}
                />
                <Text variant="labelSmall" style={{ color: catColor, marginLeft: 4 }}>
                  {t(`notes.${item.category}`)}
                </Text>
              </View>
              {item.pinned && (
                <MaterialCommunityIcons
                  name="pin"
                  size={14}
                  color={colors.primary}
                  style={{ marginLeft: spacing.xs }}
                />
              )}
              <Text
                variant="labelSmall"
                style={{ color: theme.colors.onSurfaceVariant, marginLeft: 'auto' }}
              >
                {formatDate(item.updatedAt)}
              </Text>
            </View>

            {/* Title */}
            <Text
              variant="titleSmall"
              style={{ color: theme.colors.onSurface, marginTop: spacing.xs }}
              numberOfLines={1}
            >
              {item.title || t('notes.newNote')}
            </Text>

            {/* Content preview */}
            {item.content ? (
              <Text
                variant="bodySmall"
                style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}
                numberOfLines={2}
              >
                {item.content}
              </Text>
            ) : null}
          </View>
        </Pressable>
      );
    },
    [theme, router, t, formatDate],
  );

  const isSearching = search.trim().length > 0 || filterCategory !== 'all';

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <Searchbar
        placeholder={t('notes.search')}
        value={search}
        onChangeText={setSearch}
        style={styles.searchbar}
        inputStyle={styles.searchInput}
        elevation={0}
      />

      {/* Category filter chips */}
      <FlatList
        horizontal
        data={['all' as const, ...NOTE_CATEGORIES]}
        keyExtractor={(c) => c}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
        style={styles.chipList}
        renderItem={({ item: cat }) => {
          const isSelected = filterCategory === cat;
          const chipColor = cat === 'all' ? colors.primary : CATEGORY_COLORS[cat];
          return (
            <Chip
              selected={isSelected}
              onPress={() => setFilterCategory(cat)}
              style={[styles.chip, isSelected && { backgroundColor: chipColor + '20' }]}
              textStyle={[{ fontSize: 12 }, isSelected ? { color: chipColor } : undefined]}
              icon={cat !== 'all' ? CATEGORY_ICONS[cat] : undefined}
              compact
              showSelectedCheck={false}
            >
              {cat === 'all' ? t('common.all') : t(`notes.${cat}`)}
            </Chip>
          );
        }}
      />

      {/* Notes count */}
      <View style={styles.countRow}>
        <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
          {filtered.length} {filtered.length === 1 ? t('notes.note') : t('notes.notesCount')}
        </Text>
      </View>

      <FlashList
        data={filtered}
        keyExtractor={(n) => n.id}
        renderItem={renderNote}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.empty}>
            <MaterialCommunityIcons
              name={isSearching ? 'file-search-outline' : 'note-text-outline'}
              size={48}
              color={theme.colors.onSurfaceVariant}
            />
            <Text
              variant="bodyLarge"
              style={{
                color: theme.colors.onSurfaceVariant,
                marginTop: spacing.md,
                textAlign: 'center',
              }}
            >
              {isSearching ? t('notes.noResults') : t('notes.noNotes')}
            </Text>
            {!isSearching && (
              <Text
                variant="bodySmall"
                style={{
                  color: theme.colors.onSurfaceVariant,
                  marginTop: spacing.xs,
                  textAlign: 'center',
                }}
              >
                {t('notes.noNotesHint')}
              </Text>
            )}
          </View>
        }
      />

      <FAB
        icon="plus"
        onPress={handleCreate}
        style={[styles.fab, { backgroundColor: colors.primary }]}
        color="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  searchbar: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xs,
    marginBottom: 0,
    height: 40,
    borderRadius: 20,
  },
  searchInput: {
    fontSize: 14,
    minHeight: 40,
  },
  chipList: {
    maxHeight: 44,
  },
  chipRow: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    gap: spacing.xs,
    alignItems: 'center',
  },
  chip: {
    borderRadius: 16,
    height: 32,
  },
  countRow: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xs,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.scrollBottom,
  },
  noteCard: {
    borderRadius: 12,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  accentBar: {
    width: 4,
  },
  noteBody: {
    flex: 1,
    padding: spacing.md,
    paddingLeft: spacing.md,
  },
  noteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 10,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
    paddingHorizontal: spacing.xl,
  },
  fab: {
    position: 'absolute',
    right: spacing.xl,
    bottom: spacing.xl,
    borderRadius: 28,
  },
});
