import React from 'react';
import { View } from 'react-native';
import { Text, TextInput, Button, Portal, Modal, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { spacing } from '@/src/theme';

interface SubtaskEditModalProps {
  visible: boolean;
  title: string;
  description: string;
  onChangeTitle: (text: string) => void;
  onChangeDescription: (text: string) => void;
  onSave: () => void;
  onDismiss: () => void;
}

export function SubtaskEditModal({
  visible,
  title,
  description,
  onChangeTitle,
  onChangeDescription,
  onSave,
  onDismiss,
}: SubtaskEditModalProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[styles.modal, { backgroundColor: theme.colors.background }]}
      >
        <Text
          variant="titleMedium"
          style={{ color: theme.colors.onSurface, marginBottom: spacing.lg }}
        >
          {t('tasks.editSubtask')}
        </Text>
        <TextInput
          label={t('tasks.subtaskTitle')}
          value={title}
          onChangeText={onChangeTitle}
          mode="outlined"
          style={{ marginBottom: spacing.md, backgroundColor: 'transparent' }}
        />
        <TextInput
          label={t('tasks.subtaskDescription')}
          value={description}
          onChangeText={onChangeDescription}
          mode="outlined"
          multiline
          numberOfLines={4}
          style={{ marginBottom: spacing.lg, backgroundColor: 'transparent', minHeight: 100 }}
        />
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.sm }}>
          <Button mode="text" onPress={onDismiss}>
            {t('common.cancel')}
          </Button>
          <Button mode="contained" onPress={onSave} disabled={!title.trim()}>
            {t('common.save')}
          </Button>
        </View>
      </Modal>
    </Portal>
  );
}

const styles = {
  modal: {
    margin: spacing.lg,
    padding: spacing.xl,
    borderRadius: 16,
  },
} as const;
