import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Platform } from 'react-native';
import { Image } from 'expo-image';
import {
  Modal,
  Portal,
  Text,
  Button,
  Checkbox,
  RadioButton,
  Chip,
  TextInput,
  IconButton,
  useTheme,
} from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { usePhotoProof } from '@/src/hooks/usePhotoProof';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';
import type { Task, Subtask } from '@/src/types';

interface CompleteTaskModalProps {
  visible: boolean;
  task: Task | null;
  coupleId?: string;
  userName: string;
  partnerName: string;
  userId: string;
  partnerId?: string;
  onDismiss: () => void;
  onConfirm: (
    completedBy: string,
    updatedSubtasks: Subtask[],
    completionNote?: string,
    photoUrl?: string,
  ) => void;
}

export const CompleteTaskModal = React.memo(function CompleteTaskModal({
  visible,
  task,
  coupleId,
  userName,
  partnerName,
  userId,
  partnerId,
  onDismiss,
  onConfirm,
}: CompleteTaskModalProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [selectedUser, setSelectedUser] = useState(userId);
  const [localSubtasks, setLocalSubtasks] = useState<Subtask[]>([]);
  const [taskCompletionNote, setTaskCompletionNote] = useState('');
  const {
    photoUri,
    isCapturing,
    isUploading,
    capturePhoto,
    pickFromGallery,
    uploadPhoto,
    clearPhoto,
  } = usePhotoProof();

  React.useEffect(() => {
    if (task && visible) {
      setLocalSubtasks(task.subtasks.map((s) => ({ ...s })));
      setSelectedUser(userId);
      setTaskCompletionNote('');
      clearPhoto();
    }
  }, [task, visible, userId, clearPhoto]);

  const incompleteSubtasks = localSubtasks.filter((s) => !s.completed);
  const hasIncompleteSubtasks = incompleteSubtasks.length > 0;

  const handleToggleSubtask = useCallback((subtaskId: string) => {
    setLocalSubtasks((prev) =>
      prev.map((s) => (s.id === subtaskId ? { ...s, completed: !s.completed } : s)),
    );
  }, []);

  const handleConfirm = useCallback(async () => {
    if (!task) return;
    let photoUrl: string | undefined;
    if (photoUri && coupleId && task.id) {
      try {
        photoUrl = (await uploadPhoto(coupleId, task.id)) ?? undefined;
      } catch {
        // Photo upload failed — continue without photo
      }
    }
    onConfirm(selectedUser, localSubtasks, taskCompletionNote.trim() || undefined, photoUrl);
  }, [
    task,
    selectedUser,
    localSubtasks,
    taskCompletionNote,
    photoUri,
    coupleId,
    uploadPhoto,
    onConfirm,
  ]);

  if (!task) return null;

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[styles.modal, { backgroundColor: theme.colors.surface }]}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text
            variant="titleLarge"
            style={[styles.title, { color: theme.colors.onSurface }]}
            accessibilityRole="header"
          >
            {t('completion.confirmTitle')}
          </Text>

          <Text
            variant="bodyMedium"
            style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.lg }}
          >
            {t('completion.confirmMessage', { task: task.title })}
          </Text>

          {/* Who completed the task */}
          <Text
            variant="titleSmall"
            style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
          >
            {t('completion.whoCompleted')}
          </Text>
          <RadioButton.Group onValueChange={setSelectedUser} value={selectedUser}>
            <View style={styles.radioRow}>
              <RadioButton.Item
                label={userName}
                value={userId}
                color={colors.primary}
                style={styles.radioItem}
                labelStyle={{ color: theme.colors.onSurface }}
              />
            </View>
            {partnerId ? (
              <View style={styles.radioRow}>
                <RadioButton.Item
                  label={partnerName}
                  value={partnerId}
                  color={colors.primary}
                  style={styles.radioItem}
                  labelStyle={{ color: theme.colors.onSurface }}
                />
              </View>
            ) : null}
          </RadioButton.Group>

          {/* Incomplete subtasks */}
          {task.subtasks.length > 0 ? (
            <>
              <Text
                variant="titleSmall"
                style={[
                  styles.sectionLabel,
                  { color: theme.colors.onSurfaceVariant, marginTop: spacing.lg },
                ]}
              >
                {t('completion.subtasksSection')} ({localSubtasks.filter((s) => s.completed).length}
                /{localSubtasks.length})
              </Text>
              {localSubtasks.map((sub) => {
                const subAssignee =
                  sub.assignedTo === userId
                    ? userName
                    : sub.assignedTo === partnerId
                      ? partnerName
                      : null;
                return (
                  <View key={sub.id} style={{ marginBottom: spacing.xs }}>
                    <View style={styles.subtaskRow}>
                      <View
                        accessibilityLabel={`${sub.title}: ${sub.completed ? t('tasks.completed') : t('tasks.pending')}`}
                        accessibilityRole="checkbox"
                      >
                        <Checkbox
                          status={sub.completed ? 'checked' : 'unchecked'}
                          onPress={() => handleToggleSubtask(sub.id)}
                          color={colors.success}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text
                          variant="bodyMedium"
                          style={[
                            { color: theme.colors.onSurface },
                            sub.completed && { textDecorationLine: 'line-through', opacity: 0.5 },
                          ]}
                        >
                          {sub.title}
                        </Text>
                        <View style={{ flexDirection: 'row', gap: spacing.xs, marginTop: 2 }}>
                          {sub.subtaskType ? (
                            <Chip
                              compact
                              style={{
                                height: 22,
                                backgroundColor:
                                  sub.subtaskType === 'mental'
                                    ? colors.mentalLoad
                                    : colors.physicalLoad,
                              }}
                              textStyle={{ fontSize: 9, lineHeight: 13 }}
                            >
                              {sub.subtaskType === 'mental' ? '🧠' : '💪'}{' '}
                              {t(`tasks.${sub.subtaskType}`)}
                            </Chip>
                          ) : null}
                          {subAssignee ? (
                            <Chip
                              compact
                              style={{ height: 22, backgroundColor: theme.colors.surfaceVariant }}
                              textStyle={{ fontSize: 9, lineHeight: 13 }}
                            >
                              {subAssignee}
                            </Chip>
                          ) : null}
                        </View>
                      </View>
                    </View>
                  </View>
                );
              })}
              {hasIncompleteSubtasks ? (
                <Text variant="bodySmall" style={{ color: colors.warning, marginTop: spacing.sm }}>
                  {t('completion.subtasksIncompleteHint', { count: incompleteSubtasks.length })}
                </Text>
              ) : null}
            </>
          ) : null}

          {/* Result / completion note */}
          <Text
            variant="titleSmall"
            style={[
              styles.sectionLabel,
              { color: theme.colors.onSurfaceVariant, marginTop: spacing.lg },
            ]}
          >
            {t('completion.resultLabel')}
          </Text>
          <TextInput
            placeholder={t('completion.resultPlaceholder')}
            value={taskCompletionNote}
            onChangeText={setTaskCompletionNote}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={{ backgroundColor: 'transparent', marginBottom: spacing.sm }}
            accessibilityLabel={t('completion.resultLabel')}
          />

          {/* Photo proof */}
          {Platform.OS !== 'web' && (
            <View style={{ marginTop: spacing.md, marginBottom: spacing.sm }}>
              <Text
                variant="titleSmall"
                style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
              >
                {t('completion.photoProof')}
              </Text>
              {photoUri ? (
                <View style={styles.photoPreview}>
                  <Image
                    source={photoUri}
                    style={styles.photoImage}
                    contentFit="cover"
                    transition={200}
                  />
                  <IconButton
                    icon="close-circle"
                    size={22}
                    onPress={clearPhoto}
                    style={styles.photoRemove}
                    accessibilityLabel={t('common.delete')}
                  />
                </View>
              ) : (
                <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                  <Button
                    mode="outlined"
                    icon="camera"
                    onPress={capturePhoto}
                    loading={isCapturing}
                    compact
                    style={{ flex: 1 }}
                    accessibilityLabel={t('completion.takePhoto')}
                  >
                    {t('completion.takePhoto')}
                  </Button>
                  <Button
                    mode="outlined"
                    icon="image"
                    onPress={pickFromGallery}
                    loading={isCapturing}
                    compact
                    style={{ flex: 1 }}
                    accessibilityLabel={t('completion.fromGallery')}
                  >
                    {t('completion.fromGallery')}
                  </Button>
                </View>
              )}
            </View>
          )}

          {/* Actions */}
          <View style={styles.actions}>
            <Button
              mode="outlined"
              onPress={onDismiss}
              style={styles.actionBtn}
              accessibilityRole="button"
              accessibilityLabel={t('common.cancel')}
            >
              {t('common.cancel')}
            </Button>
            <Button
              mode="contained"
              onPress={handleConfirm}
              loading={isUploading}
              disabled={isUploading}
              style={styles.actionBtn}
              buttonColor={hasIncompleteSubtasks ? colors.warning : colors.success}
              accessibilityRole="button"
              accessibilityLabel={
                hasIncompleteSubtasks ? t('completion.completeAnyway') : t('completion.confirm')
              }
            >
              {hasIncompleteSubtasks ? t('completion.completeAnyway') : t('completion.confirm')}
            </Button>
          </View>
        </ScrollView>
      </Modal>
    </Portal>
  );
});

const styles = StyleSheet.create({
  modal: {
    margin: spacing.xl,
    padding: spacing.xl,
    borderRadius: borderRadius.xl,
    maxHeight: '80%',
    ...elevation.xl,
  },
  title: {
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  sectionLabel: {
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  radioRow: {
    marginBottom: -spacing.xs,
  },
  radioItem: {
    paddingVertical: 2,
  },
  subtaskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  actionBtn: {
    flex: 1,
    borderRadius: borderRadius.md,
  },
  photoPreview: {
    position: 'relative',
    alignSelf: 'center',
  },
  photoImage: {
    width: 160,
    height: 120,
    borderRadius: 8,
  },
  photoRemove: {
    position: 'absolute',
    top: -8,
    right: -8,
  },
});
