import React from 'react';
import { View } from 'react-native';
import { Text, TextInput, Button, Portal, Modal, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { spacing } from '@/src/theme';

interface SubtaskCompletionModalProps {
  visible: boolean;
  subtaskTitle?: string;
  completionNote: string;
  onChangeNote: (text: string) => void;
  onConfirm: () => void;
  onDismiss: () => void;
}

export function SubtaskCompletionModal({
  visible,
  subtaskTitle,
  completionNote,
  onChangeNote,
  onConfirm,
  onDismiss,
}: SubtaskCompletionModalProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={{
          margin: spacing.lg,
          padding: spacing.xl,
          borderRadius: 16,
          backgroundColor: theme.colors.background,
        }}
      >
        <Text
          variant="titleMedium"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.xs }}
        >
          {t('completion.confirmSubtask')}
        </Text>
        {subtaskTitle ? (
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.lg }}
          >
            {subtaskTitle}
          </Text>
        ) : null}
        <TextInput
          label={t('completion.resultLabel')}
          placeholder={t('completion.resultPlaceholder')}
          value={completionNote}
          onChangeText={onChangeNote}
          mode="outlined"
          multiline
          numberOfLines={3}
          style={{ marginBottom: spacing.lg, backgroundColor: 'transparent' }}
        />
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.sm }}>
          <Button mode="text" onPress={onDismiss}>
            {t('common.cancel')}
          </Button>
          <Button mode="contained" onPress={onConfirm}>
            {t('completion.markDone')}
          </Button>
        </View>
      </Modal>
    </Portal>
  );
}
