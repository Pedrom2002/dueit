import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput as RNTextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated';
import { useTheme, IconButton, Chip } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useToastStore } from '@/src/stores/toastStore';
import { quickAddSchema } from '@/src/validation/schemas';
import { parseNaturalLanguageTask, type ParsedTask } from '@/src/services/nlParserService';
import { hapticLight } from '@/src/utils/haptics';
import { colors, spacing } from '@/src/theme';

interface QuickAddProps {
  onSubmit: (title: string, parsed?: ParsedTask) => void;
  onExpand?: () => void;
  placeholder?: string;
}

export function QuickAdd({ onSubmit, onExpand, placeholder }: QuickAddProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const showToast = useToastStore((s) => s.show);
  const [title, setTitle] = useState('');
  const [parsedPreview, setParsedPreview] = useState<ParsedTask | null>(null);
  const inputRef = useRef<RNTextInput>(null);

  // Debounce NL parsing so it doesn't run on every keystroke
  useEffect(() => {
    if (title.trim().length > 3) {
      const timer = setTimeout(() => {
        const parsed = parseNaturalLanguageTask(title);
        if (parsed.dueDate || parsed.dueTime || parsed.priority || parsed.assignedTo) {
          setParsedPreview(parsed);
        } else {
          setParsedPreview(null);
        }
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setParsedPreview(null);
    }
  }, [title]);

  const handleChangeText = useCallback((text: string) => {
    setTitle(text);
  }, []);

  const handleSubmit = useCallback(() => {
    const parsed = parseNaturalLanguageTask(title);
    const result = quickAddSchema.safeParse({ title: parsed.title || title });
    if (!result.success) {
      showToast(t(result.error.issues[0]?.message ?? 'errors.invalidInput'));
      return;
    }
    hapticLight();
    onSubmit(result.data.title, parsed);
    setTitle('');
    setParsedPreview(null);
  }, [title, onSubmit, showToast, t]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={100}
    >
      <View
        style={[
          styles.container,
          { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.outlineVariant },
        ]}
      >
        <View style={styles.inputRow}>
          <RNTextInput
            ref={inputRef}
            value={title}
            onChangeText={handleChangeText}
            placeholder={placeholder ?? t('tasks.whatToDo')}
            placeholderTextColor={theme.colors.onSurfaceVariant}
            style={[styles.input, { color: theme.colors.onSurface }]}
            onSubmitEditing={handleSubmit}
            returnKeyType="done"
            blurOnSubmit={false}
            accessibilityLabel={t('tasks.quickAdd')}
            accessibilityHint={t('tasks.whatToDo')}
            testID="quick-add-input"
          />
          {title.trim().length > 0 && (
            <IconButton
              icon="arrow-up-circle"
              iconColor={colors.primary}
              size={32}
              onPress={handleSubmit}
              accessibilityLabel={t('tasks.createTask')}
              testID="quick-add-submit"
            />
          )}
          {onExpand && (
            <IconButton
              icon="arrow-expand"
              iconColor={theme.colors.onSurfaceVariant}
              size={24}
              onPress={onExpand}
              accessibilityLabel={t('tasks.newTask')}
            />
          )}
        </View>
        {parsedPreview && (
          <Animated.View
            entering={FadeInDown.duration(200)}
            exiting={FadeOut.duration(150)}
            style={styles.previewRow}
          >
            {parsedPreview.dueDate && (
              <Chip
                compact
                icon="calendar"
                style={styles.previewChip}
                textStyle={styles.previewChipText}
              >
                {parsedPreview.dueDate.toLocaleDateString(undefined, {
                  day: 'numeric',
                  month: 'short',
                })}
              </Chip>
            )}
            {parsedPreview.dueTime && (
              <Chip
                compact
                icon="clock-outline"
                style={styles.previewChip}
                textStyle={styles.previewChipText}
              >
                {parsedPreview.dueTime}
              </Chip>
            )}
            {parsedPreview.priority && (
              <Chip
                compact
                icon="flag"
                style={styles.previewChip}
                textStyle={styles.previewChipText}
              >
                {parsedPreview.priority}
              </Chip>
            )}
            {parsedPreview.assignedTo && (
              <Chip
                compact
                icon="account"
                style={styles.previewChip}
                textStyle={styles.previewChipText}
              >
                {parsedPreview.assignedTo}
              </Chip>
            )}
          </Animated.View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 44,
  },
  previewRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingBottom: 4,
  },
  previewChip: {
    height: 26,
    backgroundColor: colors.primary + '15',
  },
  previewChipText: {
    fontSize: 11,
  },
});
