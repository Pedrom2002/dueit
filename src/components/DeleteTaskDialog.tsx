import React, { useState, useCallback } from 'react';
import { Text, Button, Portal, Dialog } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { hapticWarning } from '@/src/utils/haptics';
import { colors } from '@/src/theme';

interface DeleteTaskDialogProps {
  visible: boolean;
  taskTitle: string;
  similarCount: number;
  isDeleting?: boolean;
  onDeleteOne: () => void;
  onDeleteAll: () => void;
  onDismiss: () => void;
}

export function DeleteTaskDialog({
  visible,
  taskTitle,
  similarCount,
  isDeleting,
  onDeleteOne,
  onDeleteAll,
  onDismiss,
}: DeleteTaskDialogProps) {
  const { t } = useTranslation();
  const [showDeleteAllConfirm, setShowDeleteAllConfirm] = useState(false);

  const handleDismiss = useCallback(() => {
    setShowDeleteAllConfirm(false);
    onDismiss();
  }, [onDismiss]);

  const handleDeleteOne = useCallback(() => {
    hapticWarning();
    onDeleteOne();
  }, [onDeleteOne]);

  const handleDeleteAll = useCallback(() => {
    hapticWarning();
    onDeleteAll();
    setShowDeleteAllConfirm(false);
  }, [onDeleteAll]);

  return (
    <Portal>
      <Dialog visible={visible && !showDeleteAllConfirm} onDismiss={handleDismiss}>
        <Dialog.Title>{t('tasks.deleteTask')}</Dialog.Title>
        <Dialog.Content>
          <Text variant="bodyMedium">{t('tasks.deleteConfirm')}</Text>
        </Dialog.Content>
        <Dialog.Actions
          style={{ flexDirection: 'column', alignItems: 'stretch', paddingHorizontal: 16 }}
        >
          <Button
            onPress={handleDeleteOne}
            textColor={colors.error}
            loading={isDeleting}
            disabled={isDeleting}
          >
            {t('tasks.deleteThisOnly')}
          </Button>
          {similarCount > 1 && (
            <Button
              onPress={() => setShowDeleteAllConfirm(true)}
              textColor={colors.error}
              loading={isDeleting}
              disabled={isDeleting}
            >
              {t('tasks.deleteAllSimilar')}
            </Button>
          )}
          <Button onPress={handleDismiss} disabled={isDeleting}>
            {t('common.cancel')}
          </Button>
        </Dialog.Actions>
      </Dialog>

      <Dialog visible={showDeleteAllConfirm} onDismiss={() => setShowDeleteAllConfirm(false)}>
        <Dialog.Title>{t('tasks.deleteTask')}</Dialog.Title>
        <Dialog.Content>
          <Text variant="bodyMedium">
            {t('tasks.deleteAllConfirm', { count: similarCount, title: taskTitle })}
          </Text>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={() => setShowDeleteAllConfirm(false)} disabled={isDeleting}>
            {t('common.cancel')}
          </Button>
          <Button
            onPress={handleDeleteAll}
            textColor={colors.error}
            loading={isDeleting}
            disabled={isDeleting}
          >
            {t('common.delete')}
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}
