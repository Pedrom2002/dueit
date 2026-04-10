import React, { useState, useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button, SegmentedButtons, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useInventory } from '@/src/hooks/useInventory';
import { useAuthStore, selectUser, selectCouple } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import { colors, spacing } from '@/src/theme';
import type { InventoryCategory, ItemCondition } from '@/src/types/inventory';

const CATEGORIES: InventoryCategory[] = [
  'kitchen',
  'bedroom',
  'bathroom',
  'living_room',
  'laundry',
  'garage',
  'garden',
  'storage',
  'office',
  'other',
];

const CONDITIONS: ItemCondition[] = ['new', 'good', 'fair', 'poor'];

export default function InventoryItemScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const user = useAuthStore(selectUser);
  const couple = useAuthStore(selectCouple);
  const { items, createItem, updateItem, removeItem } = useInventory();
  const showToast = useToastStore((s) => s.show);

  const existing = useMemo(() => (id ? items.find((i) => i.id === id) : undefined), [id, items]);
  const isEditing = !!existing;

  const [name, setName] = useState(existing?.name ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [category, setCategory] = useState<InventoryCategory>(existing?.category ?? 'other');
  const [location, setLocation] = useState(existing?.location ?? '');
  const [quantity, setQuantity] = useState(String(existing?.quantity ?? 1));
  const [condition, setCondition] = useState<ItemCondition>(existing?.condition ?? 'good');
  const [notes, setNotes] = useState(existing?.notes ?? '');
  const [tags, setTags] = useState(existing?.tags?.join(', ') ?? '');

  // Location autocomplete suggestions
  const locationSuggestions = useMemo(() => {
    const locs = new Set(items.map((i) => i.location).filter(Boolean));
    if (!location.trim()) return [];
    const q = location.toLowerCase();
    return [...locs].filter((l) => l!.toLowerCase().includes(q) && l !== location).slice(0, 3);
  }, [items, location]);

  const handleSave = () => {
    if (!name.trim()) {
      showToast(t('validation.required'), 'error');
      return;
    }

    const parsedTags = tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const data = {
      name: name.trim(),
      description: description.trim() || undefined,
      category,
      location: location.trim() || undefined,
      quantity: parseInt(quantity) || 1,
      condition,
      notes: notes.trim() || undefined,
      tags: parsedTags.length > 0 ? parsedTags : undefined,
      coupleId: couple?.id ?? '',
      createdBy: user?.id ?? '',
    };

    if (isEditing) {
      updateItem({ id: existing!.id, updates: data });
    } else {
      createItem(data);
    }
    router.back();
  };

  const handleDelete = () => {
    if (existing) {
      removeItem(existing.id);
      router.back();
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <TextInput
          label={t('inventory.name')}
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
          maxLength={200}
        />
        <TextInput
          label={t('inventory.description')}
          value={description}
          onChangeText={setDescription}
          mode="outlined"
          style={styles.input}
          multiline
          maxLength={500}
        />

        <Text
          variant="labelLarge"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.xs }}
        >
          {t('inventory.category')}
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
          <View style={styles.chipsRow}>
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                mode={category === cat ? 'contained' : 'outlined'}
                compact
                onPress={() => setCategory(cat)}
                buttonColor={category === cat ? colors.primary : undefined}
                textColor={category === cat ? '#fff' : theme.colors.onSurface}
                style={styles.catButton}
              >
                {t(`inventory.cat_${cat}`)}
              </Button>
            ))}
          </View>
        </ScrollView>

        <TextInput
          label={t('inventory.location')}
          value={location}
          onChangeText={setLocation}
          mode="outlined"
          style={styles.input}
          maxLength={100}
        />
        {locationSuggestions.length > 0 && (
          <View style={styles.suggestions}>
            {locationSuggestions.map((s) => (
              <Button key={s} compact mode="text" onPress={() => setLocation(s!)}>
                {s}
              </Button>
            ))}
          </View>
        )}

        <View style={styles.row}>
          <TextInput
            label={t('inventory.quantity')}
            value={quantity}
            onChangeText={setQuantity}
            mode="outlined"
            keyboardType="numeric"
            style={[styles.input, { flex: 1 }]}
            maxLength={5}
          />
        </View>

        <Text
          variant="labelLarge"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.xs, marginTop: spacing.sm }}
        >
          {t('inventory.condition')}
        </Text>
        <SegmentedButtons
          value={condition}
          onValueChange={(v) => setCondition(v as ItemCondition)}
          buttons={CONDITIONS.map((c) => ({ value: c, label: t(`inventory.condition_${c}`) }))}
          style={styles.segmented}
        />

        <TextInput
          label={t('inventory.notes')}
          value={notes}
          onChangeText={setNotes}
          mode="outlined"
          style={styles.input}
          multiline
          maxLength={1000}
        />

        <TextInput
          label={t('inventory.tags')}
          value={tags}
          onChangeText={setTags}
          mode="outlined"
          style={styles.input}
          placeholder={t('inventory.tagsPlaceholder')}
          maxLength={500}
        />

        <Button
          mode="contained"
          onPress={handleSave}
          buttonColor={colors.primary}
          textColor="#fff"
          style={styles.saveButton}
        >
          {isEditing ? t('common.save') : t('common.create')}
        </Button>

        {isEditing && (
          <Button
            mode="text"
            onPress={handleDelete}
            textColor={colors.error}
            style={styles.deleteButton}
          >
            {t('common.delete')}
          </Button>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: spacing.xl, paddingBottom: spacing.scrollBottom },
  input: { marginBottom: spacing.md },
  chipsScroll: { marginBottom: spacing.md },
  chipsRow: { flexDirection: 'row', gap: spacing.xs },
  catButton: { borderRadius: 8 },
  row: { flexDirection: 'row', gap: spacing.md },
  segmented: { marginBottom: spacing.md },
  suggestions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.sm,
    marginTop: -spacing.sm,
  },
  saveButton: { borderRadius: 12, marginTop: spacing.lg },
  deleteButton: { marginTop: spacing.sm },
});
