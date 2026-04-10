import React, { useCallback, useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, Chip, Checkbox, TextInput, Button, IconButton, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { SubtaskEditModal } from '@/src/components/SubtaskEditModal';
import { SubtaskCompletionModal } from '@/src/components/SubtaskCompletionModal';
import { colors, spacing } from '@/src/theme';
import type { Subtask, SubtaskType, Task } from '@/src/types';

interface TaskDetailSubtasksProps {
  task: Task;
  userName: string;
  partnerName: string;
  userId?: string;
  partnerId?: string;
  onUpdateSubtasks: (subtasks: Subtask[]) => void;
}

export function TaskDetailSubtasks({
  task,
  userName,
  partnerName,
  userId,
  partnerId,
  onUpdateSubtasks,
}: TaskDetailSubtasksProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [newSubtaskType, setNewSubtaskType] = useState<SubtaskType>('physical');
  const [newSubtaskAssignee, setNewSubtaskAssignee] = useState<string>('anyone');
  const [expandedSubtaskId, setExpandedSubtaskId] = useState<string | null>(null);
  const [editingSubtask, setEditingSubtask] = useState<{
    id: string;
    title: string;
    description: string;
  } | null>(null);
  const [completingSubtaskId, setCompletingSubtaskId] = useState<string | null>(null);
  const [completionNote, setCompletionNote] = useState('');

  const completedSubtasks = task.subtasks.filter((s) => s.completed).length;

  const handleToggleSubtask = useCallback(
    (subtaskId: string) => {
      const sub = task.subtasks.find((s) => s.id === subtaskId);
      if (!sub) return;
      if (sub.completed) {
        const updated = task.subtasks.map((s) =>
          s.id === subtaskId ? { ...s, completed: false, completionNote: undefined } : s,
        );
        onUpdateSubtasks(updated);
      } else {
        setCompletingSubtaskId(subtaskId);
        setCompletionNote('');
      }
    },
    [task.subtasks, onUpdateSubtasks],
  );

  const handleConfirmSubtaskComplete = useCallback(() => {
    if (!completingSubtaskId) return;
    const updated = task.subtasks.map((s) =>
      s.id === completingSubtaskId
        ? { ...s, completed: true, completionNote: completionNote.trim() || undefined }
        : s,
    );
    onUpdateSubtasks(updated);
    setCompletingSubtaskId(null);
    setCompletionNote('');
  }, [task.subtasks, completingSubtaskId, completionNote, onUpdateSubtasks]);

  const handleToggleSubtaskType = useCallback(
    (subtaskId: string) => {
      const updated = task.subtasks.map((s) =>
        s.id === subtaskId
          ? {
              ...s,
              subtaskType: (s.subtaskType === 'mental' ? 'physical' : 'mental') as SubtaskType,
            }
          : s,
      );
      onUpdateSubtasks(updated);
    },
    [task.subtasks, onUpdateSubtasks],
  );

  const handleCycleSubtaskAssignee = useCallback(
    (subtaskId: string) => {
      const updated = task.subtasks.map((s) => {
        if (s.id !== subtaskId) return s;
        if (!s.assignedTo) return { ...s, assignedTo: userId };
        if (s.assignedTo === userId) return { ...s, assignedTo: partnerId };
        return { ...s, assignedTo: undefined };
      });
      onUpdateSubtasks(updated);
    },
    [task.subtasks, userId, partnerId, onUpdateSubtasks],
  );

  const handleDeleteSubtask = useCallback(
    (subtaskId: string) => {
      onUpdateSubtasks(task.subtasks.filter((s) => s.id !== subtaskId));
    },
    [task.subtasks, onUpdateSubtasks],
  );

  const handleSaveEditSubtask = useCallback(() => {
    if (!editingSubtask) return;
    const trimmed = editingSubtask.title.trim();
    if (!trimmed) {
      setEditingSubtask(null);
      return;
    }
    const updated = task.subtasks.map((s) =>
      s.id === editingSubtask.id
        ? { ...s, title: trimmed, description: editingSubtask.description.trim() || undefined }
        : s,
    );
    onUpdateSubtasks(updated);
    setEditingSubtask(null);
  }, [task.subtasks, editingSubtask, onUpdateSubtasks]);

  const handleAddSubtask = useCallback(() => {
    const trimmed = newSubtaskTitle.trim();
    if (!trimmed || /[<>{}]/.test(trimmed)) return;
    const assignedTo =
      newSubtaskAssignee === 'me'
        ? userId
        : newSubtaskAssignee === 'partner'
          ? partnerId
          : undefined;
    const newSubtask: Subtask = {
      id: 'sub-' + Date.now(),
      title: trimmed,
      completed: false,
      sortOrder: task.subtasks.length,
      subtaskType: newSubtaskType,
      assignedTo,
    };
    onUpdateSubtasks([...task.subtasks, newSubtask]);
    setNewSubtaskTitle('');
  }, [
    task.subtasks,
    newSubtaskTitle,
    newSubtaskType,
    newSubtaskAssignee,
    userId,
    partnerId,
    onUpdateSubtasks,
  ]);

  return (
    <>
      <Text
        variant="titleSmall"
        style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.md }}
      >
        {t('tasks.subtasks')} ({completedSubtasks}/{task.subtasks.length})
      </Text>

      {task.subtasks.map((sub) => {
        const subAssignee =
          sub.assignedTo === userId
            ? userName
            : sub.assignedTo === partnerId
              ? partnerName
              : t('assignment.anyone');
        const isMental = sub.subtaskType === 'mental';
        const isExpanded = expandedSubtaskId === sub.id;
        return (
          <View key={sub.id} style={{ marginBottom: spacing.sm }}>
            <View
              style={styles.subtaskRow}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: sub.completed }}
            >
              <Checkbox
                status={sub.completed ? 'checked' : 'unchecked'}
                onPress={() => handleToggleSubtask(sub.id)}
                color={colors.primary}
              />
              <Pressable
                style={{ flex: 1 }}
                onPress={() =>
                  sub.description ? setExpandedSubtaskId(isExpanded ? null : sub.id) : undefined
                }
                onLongPress={() =>
                  setEditingSubtask({
                    id: sub.id,
                    title: sub.title,
                    description: sub.description ?? '',
                  })
                }
                accessibilityHint={t('tasks.longPressToEdit')}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text
                    variant="bodyMedium"
                    style={[
                      { color: theme.colors.onSurface, flex: 1 },
                      sub.completed && { textDecorationLine: 'line-through', opacity: 0.5 },
                    ]}
                  >
                    {sub.title}
                  </Text>
                  {sub.description ? (
                    <Text
                      style={{ fontSize: 12, color: theme.colors.onSurfaceVariant, marginLeft: 4 }}
                    >
                      {isExpanded ? '▲' : '▼'}
                    </Text>
                  ) : null}
                </View>
              </Pressable>
              <IconButton
                icon="pencil-outline"
                size={18}
                onPress={() =>
                  setEditingSubtask({
                    id: sub.id,
                    title: sub.title,
                    description: sub.description ?? '',
                  })
                }
                accessibilityLabel={t('common.edit')}
              />
              <IconButton
                icon="close"
                size={18}
                onPress={() => handleDeleteSubtask(sub.id)}
                accessibilityLabel={t('common.delete')}
              />
            </View>
            {isExpanded && sub.description ? (
              <Text
                variant="bodySmall"
                style={{
                  color: theme.colors.onSurfaceVariant,
                  marginLeft: 48,
                  marginTop: 4,
                  fontStyle: 'italic',
                }}
              >
                {sub.description}
              </Text>
            ) : null}
            <View style={{ flexDirection: 'row', gap: spacing.xs, marginLeft: 48, marginTop: 2 }}>
              <Chip
                compact
                onPress={() => handleToggleSubtaskType(sub.id)}
                style={{
                  height: 26,
                  backgroundColor: isMental ? colors.mentalLoad : colors.physicalLoad,
                }}
                textStyle={{ fontSize: 10, lineHeight: 14 }}
              >
                {isMental ? '🧠' : '💪'} {t(`tasks.${sub.subtaskType ?? 'physical'}`)}
              </Chip>
              <Chip
                compact
                onPress={() => handleCycleSubtaskAssignee(sub.id)}
                style={{ height: 26, backgroundColor: theme.colors.surfaceVariant }}
                textStyle={{ fontSize: 10, lineHeight: 14 }}
              >
                {subAssignee}
              </Chip>
            </View>
            {sub.completionNote ? (
              <View
                style={[styles.subtaskNoteBox, { backgroundColor: theme.colors.surfaceVariant }]}
              >
                <Text variant="bodySmall" style={{ color: theme.colors.onSurface }}>
                  {t('completion.resultPrefix')}: {sub.completionNote}
                </Text>
              </View>
            ) : null}
          </View>
        );
      })}

      {/* Add subtask */}
      <View style={styles.addSubtaskRow}>
        <TextInput
          value={newSubtaskTitle}
          onChangeText={setNewSubtaskTitle}
          placeholder={t('tasks.addSubtask')}
          mode="flat"
          dense
          style={{ flex: 1, backgroundColor: 'transparent' }}
          onSubmitEditing={handleAddSubtask}
          accessibilityLabel={t('tasks.addSubtask')}
        />
      </View>
      <View style={{ marginLeft: spacing.md, gap: spacing.sm, marginBottom: spacing.md }}>
        <View style={{ flexDirection: 'row', gap: spacing.xs }}>
          <Chip
            compact
            selected={newSubtaskType === 'mental'}
            onPress={() => setNewSubtaskType('mental')}
            style={[
              { height: 28 },
              newSubtaskType === 'mental' && { backgroundColor: colors.mentalLoad },
            ]}
            textStyle={{ fontSize: 11 }}
            showSelectedCheck={false}
          >
            🧠 {t('tasks.mental')}
          </Chip>
          <Chip
            compact
            selected={newSubtaskType === 'physical'}
            onPress={() => setNewSubtaskType('physical')}
            style={[
              { height: 28 },
              newSubtaskType === 'physical' && { backgroundColor: colors.physicalLoad },
            ]}
            textStyle={{ fontSize: 11 }}
            showSelectedCheck={false}
          >
            💪 {t('tasks.physical')}
          </Chip>
        </View>
        <View style={{ flexDirection: 'row', gap: spacing.xs }}>
          <Chip
            compact
            selected={newSubtaskAssignee === 'anyone'}
            onPress={() => setNewSubtaskAssignee('anyone')}
            style={[
              { height: 28 },
              newSubtaskAssignee === 'anyone' && { backgroundColor: colors.primary + '20' },
            ]}
            textStyle={{ fontSize: 11 }}
            showSelectedCheck={false}
          >
            {t('assignment.anyone')}
          </Chip>
          <Chip
            compact
            selected={newSubtaskAssignee === 'me'}
            onPress={() => setNewSubtaskAssignee('me')}
            style={[
              { height: 28 },
              newSubtaskAssignee === 'me' && { backgroundColor: colors.primary + '20' },
            ]}
            textStyle={{ fontSize: 11 }}
            showSelectedCheck={false}
          >
            {userName}
          </Chip>
          {partnerId ? (
            <Chip
              compact
              selected={newSubtaskAssignee === 'partner'}
              onPress={() => setNewSubtaskAssignee('partner')}
              style={[
                { height: 28 },
                newSubtaskAssignee === 'partner' && { backgroundColor: colors.primary + '20' },
              ]}
              textStyle={{ fontSize: 11 }}
              showSelectedCheck={false}
            >
              {partnerName}
            </Chip>
          ) : null}
        </View>
        {newSubtaskTitle.trim().length > 0 ? (
          <Button
            mode="contained"
            compact
            onPress={handleAddSubtask}
            style={{ alignSelf: 'flex-end' }}
          >
            {t('tasks.addSubtask')}
          </Button>
        ) : null}
      </View>

      <SubtaskEditModal
        visible={editingSubtask !== null}
        title={editingSubtask?.title ?? ''}
        description={editingSubtask?.description ?? ''}
        onChangeTitle={(text) =>
          setEditingSubtask((prev) => (prev ? { ...prev, title: text } : prev))
        }
        onChangeDescription={(text) =>
          setEditingSubtask((prev) => (prev ? { ...prev, description: text } : prev))
        }
        onSave={handleSaveEditSubtask}
        onDismiss={() => setEditingSubtask(null)}
      />

      <SubtaskCompletionModal
        visible={completingSubtaskId !== null}
        subtaskTitle={task.subtasks.find((s) => s.id === completingSubtaskId)?.title}
        completionNote={completionNote}
        onChangeNote={setCompletionNote}
        onConfirm={handleConfirmSubtaskComplete}
        onDismiss={() => setCompletingSubtaskId(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  subtaskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  addSubtaskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  subtaskNoteBox: {
    marginLeft: 48,
    marginTop: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 6,
  },
});
