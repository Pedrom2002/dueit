import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Chip, Switch, TextInput, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '@/src/theme';
import type { QuestionnaireAnswers } from '@/src/validation/aiSchemas';

const DAY_KEYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'] as const;

interface Props {
  answers: QuestionnaireAnswers;
  onChange: (answers: QuestionnaireAnswers) => void;
}

export function AIQuestionnaire({ answers, onChange }: Props) {
  const theme = useTheme();
  const { t } = useTranslation();

  const update = (partial: Partial<QuestionnaireAnswers>) => {
    onChange({ ...answers, ...partial });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
    >
      {/* Children */}
      <View style={styles.section}>
        <View style={styles.switchRow}>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, flex: 1 }}>
            {t('ai.hasChildren')}
          </Text>
          <Switch
            value={answers.hasChildren}
            onValueChange={(v) => update({ hasChildren: v, children: v ? answers.children : [] })}
            color={colors.primary}
          />
        </View>
        {answers.hasChildren && (
          <View style={styles.subSection}>
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.sm }}
            >
              {t('ai.childrenAges')}
            </Text>
            <View style={styles.chipsRow}>
              {(['baby', 'toddler', 'child', 'teen'] as const).map((age) => {
                const count = answers.children.filter((c) => c.ageGroup === age).length;
                return (
                  <Chip
                    key={age}
                    selected={count > 0}
                    onPress={() => {
                      if (count > 0) {
                        // Remove one of this age
                        const idx = answers.children.findIndex((c) => c.ageGroup === age);
                        const next = [...answers.children];
                        next.splice(idx, 1);
                        update({ children: next });
                      } else {
                        update({ children: [...answers.children, { ageGroup: age }] });
                      }
                    }}
                    onLongPress={() => {
                      // Add another of same age
                      update({ children: [...answers.children, { ageGroup: age }] });
                    }}
                    style={[styles.chip, count > 0 && { backgroundColor: colors.primary + '20' }]}
                    textStyle={count > 0 ? { color: colors.primary } : {}}
                    showSelectedCheck={false}
                  >
                    {t(`ai.age_${age}`)} {count > 0 ? `(${count})` : ''}
                  </Chip>
                );
              })}
            </View>
          </View>
        )}
      </View>

      {/* Pets */}
      <View style={styles.section}>
        <View style={styles.switchRow}>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, flex: 1 }}>
            {t('ai.hasPets')}
          </Text>
          <Switch
            value={answers.hasPets}
            onValueChange={(v) => update({ hasPets: v, petTypes: v ? answers.petTypes : [] })}
            color={colors.primary}
          />
        </View>
        {answers.hasPets && (
          <View style={styles.subSection}>
            <View style={styles.chipsRow}>
              {(['dog', 'cat', 'other'] as const).map((pet) => {
                const selected = answers.petTypes.includes(pet);
                return (
                  <Chip
                    key={pet}
                    selected={selected}
                    onPress={() => {
                      const next = selected
                        ? answers.petTypes.filter((p) => p !== pet)
                        : [...answers.petTypes, pet];
                      update({ petTypes: next });
                    }}
                    style={[styles.chip, selected && { backgroundColor: colors.primary + '20' }]}
                    textStyle={selected ? { color: colors.primary } : {}}
                    showSelectedCheck={false}
                  >
                    {t(`ai.pet_${pet}`)}
                  </Chip>
                );
              })}
            </View>
          </View>
        )}
      </View>

      {/* Work setup */}
      <View style={styles.section}>
        <Text
          variant="titleSmall"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
        >
          {t('ai.workSetup')}
        </Text>
        <View style={styles.chipsRow}>
          {(['both_office', 'one_home', 'both_home'] as const).map((ws) => {
            const selected = answers.workSetup === ws;
            return (
              <Chip
                key={ws}
                selected={selected}
                onPress={() => update({ workSetup: selected ? '' : ws })}
                style={[styles.chip, selected && { backgroundColor: colors.primary + '20' }]}
                textStyle={selected ? { color: colors.primary } : {}}
                showSelectedCheck={false}
              >
                {t(`ai.work_${ws}`)}
              </Chip>
            );
          })}
        </View>
      </View>

      {/* Cooking */}
      <View style={styles.section}>
        <Text
          variant="titleSmall"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
        >
          {t('ai.whoCooks')}
        </Text>
        <View style={styles.chipsRow}>
          {(['me', 'partner', 'both', 'alternate'] as const).map((c) => {
            const selected = answers.cooking === c;
            return (
              <Chip
                key={c}
                selected={selected}
                onPress={() => update({ cooking: selected ? '' : c })}
                style={[styles.chip, selected && { backgroundColor: colors.primary + '20' }]}
                textStyle={selected ? { color: colors.primary } : {}}
                showSelectedCheck={false}
              >
                {t(`ai.cook_${c}`)}
              </Chip>
            );
          })}
        </View>
        <TextInput
          value={answers.specialMealNights}
          onChangeText={(v) => update({ specialMealNights: v })}
          placeholder={t('ai.specialMealsPlaceholder')}
          mode="flat"
          dense
          style={styles.textInput}
        />
      </View>

      {/* Cleaning */}
      <View style={styles.section}>
        <Text
          variant="titleSmall"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
        >
          {t('ai.cleaningDay')}
        </Text>
        <View style={styles.chipsRow}>
          {DAY_KEYS.map((dayKey, index) => {
            const selected = answers.cleaningDay === index;
            return (
              <Chip
                key={dayKey}
                selected={selected}
                onPress={() => update({ cleaningDay: selected ? null : index })}
                style={[styles.chip, selected && { backgroundColor: colors.primary + '20' }]}
                textStyle={selected ? { color: colors.primary } : {}}
                showSelectedCheck={false}
                compact
              >
                {t(`recurrence.days.${dayKey}`)}
              </Chip>
            );
          })}
        </View>
        <View style={[styles.chipsRow, { marginTop: spacing.sm }]}>
          {(['daily', 'weekly', 'biweekly'] as const).map((freq) => {
            const selected = answers.cleaningFrequency === freq;
            return (
              <Chip
                key={freq}
                selected={selected}
                onPress={() => update({ cleaningFrequency: selected ? '' : freq })}
                style={[styles.chip, selected && { backgroundColor: colors.primary + '20' }]}
                textStyle={selected ? { color: colors.primary } : {}}
                showSelectedCheck={false}
              >
                {t(`ai.freq_${freq}`)}
              </Chip>
            );
          })}
        </View>
      </View>

      {/* Shopping */}
      <View style={styles.section}>
        <Text
          variant="titleSmall"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
        >
          {t('ai.shoppingDay')}
        </Text>
        <View style={styles.chipsRow}>
          {DAY_KEYS.map((dayKey, index) => {
            const selected = answers.shoppingDay === index;
            return (
              <Chip
                key={dayKey}
                selected={selected}
                onPress={() => update({ shoppingDay: selected ? null : index })}
                style={[styles.chip, selected && { backgroundColor: colors.primary + '20' }]}
                textStyle={selected ? { color: colors.primary } : {}}
                showSelectedCheck={false}
                compact
              >
                {t(`recurrence.days.${dayKey}`)}
              </Chip>
            );
          })}
        </View>
        <View style={[styles.chipsRow, { marginTop: spacing.sm }]}>
          {(['weekly', 'biweekly', 'monthly'] as const).map((freq) => {
            const selected = answers.shoppingFrequency === freq;
            return (
              <Chip
                key={freq}
                selected={selected}
                onPress={() => update({ shoppingFrequency: selected ? '' : freq })}
                style={[styles.chip, selected && { backgroundColor: colors.primary + '20' }]}
                textStyle={selected ? { color: colors.primary } : {}}
                showSelectedCheck={false}
              >
                {t(`ai.freq_${freq}`)}
              </Chip>
            );
          })}
        </View>
      </View>

      {/* Kids activities */}
      {answers.hasChildren && (
        <View style={styles.section}>
          <Text
            variant="titleSmall"
            style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
          >
            {t('ai.kidsActivities')}
          </Text>
          <TextInput
            value={answers.kidsActivities}
            onChangeText={(v) => update({ kidsActivities: v })}
            placeholder={t('ai.kidsActivitiesPlaceholder')}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={styles.multilineInput}
            outlineColor={theme.colors.outline}
            activeOutlineColor={colors.primary}
          />
        </View>
      )}

      {/* Housing type */}
      <View style={styles.section}>
        <Text
          variant="titleSmall"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
        >
          {t('ai.housingType')}
        </Text>
        <View style={styles.chipsRow}>
          {(['apartment', 'house', 'house_garden'] as const).map((h) => {
            const selected = answers.housingType === h;
            return (
              <Chip
                key={h}
                selected={selected}
                onPress={() =>
                  update({ housingType: selected ? '' : h, hasGarden: h === 'house_garden' })
                }
                style={[styles.chip, selected && { backgroundColor: colors.primary + '20' }]}
                textStyle={selected ? { color: colors.primary } : {}}
                showSelectedCheck={false}
              >
                {t(`ai.housing_${h}`)}
              </Chip>
            );
          })}
        </View>
      </View>

      {/* Car */}
      <View style={styles.section}>
        <View style={styles.switchRow}>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, flex: 1 }}>
            {t('ai.hasCar')}
          </Text>
          <Switch
            value={answers.hasCar}
            onValueChange={(v) => update({ hasCar: v })}
            color={colors.primary}
          />
        </View>
      </View>

      {/* Laundry */}
      <View style={styles.section}>
        <Text
          variant="titleSmall"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
        >
          {t('ai.laundryFrequency')}
        </Text>
        <View style={styles.chipsRow}>
          {(['daily', 'every2days', 'weekly'] as const).map((f) => {
            const selected = answers.laundryFrequency === f;
            return (
              <Chip
                key={f}
                selected={selected}
                onPress={() => update({ laundryFrequency: selected ? '' : f })}
                style={[styles.chip, selected && { backgroundColor: colors.primary + '20' }]}
                textStyle={selected ? { color: colors.primary } : {}}
                showSelectedCheck={false}
              >
                {t(`ai.freq_${f}`)}
              </Chip>
            );
          })}
        </View>
      </View>

      {/* Financial admin */}
      <View style={styles.section}>
        <Text
          variant="titleSmall"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
        >
          {t('ai.financialAdmin')}
        </Text>
        <View style={styles.chipsRow}>
          {(['me', 'partner', 'both'] as const).map((f) => {
            const selected = answers.financialAdmin === f;
            return (
              <Chip
                key={f}
                selected={selected}
                onPress={() => update({ financialAdmin: selected ? '' : f })}
                style={[styles.chip, selected && { backgroundColor: colors.primary + '20' }]}
                textStyle={selected ? { color: colors.primary } : {}}
                showSelectedCheck={false}
              >
                {t(`ai.cook_${f}`)}
              </Chip>
            );
          })}
        </View>
      </View>

      {/* Elderly care */}
      <View style={styles.section}>
        <View style={styles.switchRow}>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, flex: 1 }}>
            {t('ai.hasElderly')}
          </Text>
          <Switch
            value={answers.hasElderly}
            onValueChange={(v) => update({ hasElderly: v })}
            color={colors.primary}
          />
        </View>
        {answers.hasElderly && (
          <TextInput
            value={answers.elderlyDetails}
            onChangeText={(v) => update({ elderlyDetails: v })}
            placeholder={t('ai.elderlyPlaceholder')}
            mode="flat"
            dense
            style={styles.textInput}
          />
        )}
      </View>

      {/* Health checkups */}
      <View style={styles.section}>
        <View style={styles.switchRow}>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, flex: 1 }}>
            {t('ai.healthCheckups')}
          </Text>
          <Switch
            value={answers.healthCheckups}
            onValueChange={(v) => update({ healthCheckups: v })}
            color={colors.primary}
          />
        </View>
      </View>

      {/* Digital management */}
      <View style={styles.section}>
        <View style={styles.switchRow}>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, flex: 1 }}>
            {t('ai.digitalManagement')}
          </Text>
          <Switch
            value={answers.digitalManagement}
            onValueChange={(v) => update({ digitalManagement: v })}
            color={colors.primary}
          />
        </View>
      </View>

      {/* Religious practice */}
      <View style={styles.section}>
        <View style={styles.switchRow}>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface, flex: 1 }}>
            {t('ai.hasReligiousPractice')}
          </Text>
          <Switch
            value={answers.hasReligiousPractice}
            onValueChange={(v) => update({ hasReligiousPractice: v })}
            color={colors.primary}
          />
        </View>
      </View>

      {/* Other routines */}
      <View style={[styles.section, { marginBottom: spacing.xl }]}>
        <Text
          variant="titleSmall"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
        >
          {t('ai.otherRoutines')}
        </Text>
        <TextInput
          value={answers.otherRoutines}
          onChangeText={(v) => update({ otherRoutines: v })}
          placeholder={t('ai.otherRoutinesPlaceholder')}
          mode="outlined"
          multiline
          numberOfLines={3}
          style={styles.multilineInput}
          outlineColor={theme.colors.outline}
          activeOutlineColor={colors.primary}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
  },
  section: {
    marginBottom: spacing.lg,
  },
  subSection: {
    marginTop: spacing.sm,
    marginLeft: spacing.md,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    marginBottom: spacing.xs,
  },
  textInput: {
    marginTop: spacing.sm,
    backgroundColor: 'transparent',
  },
  multilineInput: {
    backgroundColor: 'transparent',
    minHeight: 80,
  },
});
