import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, TextInput, Button, Chip, Checkbox, IconButton, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '@/src/theme';
import type { Subtask, SubtaskType } from '@/src/types';

interface CreateTaskSubtasksProps {
  subtasks: Subtask[];
  setSubtasks: React.Dispatch<React.SetStateAction<Subtask[]>>;
  newSubtaskTitle: string;
  setNewSubtaskTitle: (val: string) => void;
  newSubtaskType: SubtaskType;
  setNewSubtaskType: (val: SubtaskType) => void;
  newSubtaskAssignee: string;
  setNewSubtaskAssignee: (val: string) => void;
  expandedSubtaskId: string | null;
  setExpandedSubtaskId: (val: string | null) => void;
  setEditingSubtask: (val: { id: string; title: string; description: string } | null) => void;
  userName: string;
  partnerName: string;
  userId?: string;
  partnerId?: string;
  hasPartner: boolean;
}

export function CreateTaskSubtasks({
  subtasks,
  setSubtasks,
  newSubtaskTitle,
  setNewSubtaskTitle,
  newSubtaskType,
  setNewSubtaskType,
  newSubtaskAssignee,
  setNewSubtaskAssignee,
  expandedSubtaskId,
  setExpandedSubtaskId,
  setEditingSubtask,
  userName,
  partnerName,
  userId,
  partnerId,
  hasPartner,
}: CreateTaskSubtasksProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const addSubtask = () => {
    const trimmed = newSubtaskTitle.trim();
    if (!trimmed || /[<>{}]/.test(trimmed)) return;
    const assignedTo =
      newSubtaskAssignee === 'me'
        ? userId
        : newSubtaskAssignee === 'partner'
          ? partnerId
          : undefined;
    setSubtasks((prev) => [
      ...prev,
      {
        id: 'sub-' + Date.now(),
        title: trimmed,
        completed: false,
        sortOrder: prev.length,
        subtaskType: newSubtaskType,
        assignedTo,
      },
    ]);
    setNewSubtaskTitle('');
  };

  return (
    <>
      <Text
        variant="titleSmall"
        style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
      >
        {t('tasks.subtasks')} ({subtasks.length})
      </Text>

      {subtasks.map((sub) => {
        const assigneeLabel =
          sub.assignedTo === userId ? userName : sub.assignedTo === partnerId ? partnerName : null;
        const isExpanded = expandedSubtaskId === sub.id;
        return (
          <View key={sub.id} style={styles.subtaskItem}>
            <View style={styles.subtaskRow}>
              <Checkbox
                status={sub.completed ? 'checked' : 'unchecked'}
                onPress={() =>
                  setSubtasks((prev) =>
                    prev.map((s) => (s.id === sub.id ? { ...s, completed: !s.completed } : s)),
                  )
                }
                color={colors.primary}
              />
              <View style={{ flex: 1 }}>
                <Pressable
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
                        style={{
                          fontSize: 12,
                          color: theme.colors.onSurfaceVariant,
                          marginLeft: 4,
                        }}
                      >
                        {isExpanded ? '▲' : '▼'}
                      </Text>
                    ) : null}
                  </View>
                </Pressable>
                {isExpanded && sub.description ? (
                  <Text
                    variant="bodySmall"
                    style={{
                      color: theme.colors.onSurfaceVariant,
                      fontStyle: 'italic',
                      marginTop: 4,
                      marginBottom: 2,
                    }}
                  >
                    {sub.description}
                  </Text>
                ) : null}
                <View style={styles.subtaskBadges}>
                  {sub.subtaskType ? (
                    <Chip
                      compact
                      style={[
                        styles.badgeChip,
                        {
                          backgroundColor:
                            sub.subtaskType === 'mental' ? colors.mentalLoad : colors.physicalLoad,
                        },
                      ]}
                      textStyle={styles.badgeText}
                    >
                      {sub.subtaskType === 'mental' ? '🧠' : '💪'} {t(`tasks.${sub.subtaskType}`)}
                    </Chip>
                  ) : null}
                  {assigneeLabel ? (
                    <Chip
                      compact
                      style={[styles.badgeChip, { backgroundColor: theme.colors.surfaceVariant }]}
                      textStyle={styles.badgeText}
                    >
                      {assigneeLabel}
                    </Chip>
                  ) : null}
                </View>
              </View>
              <IconButton
                icon="close"
                size={18}
                onPress={() => setSubtasks((prev) => prev.filter((s) => s.id !== sub.id))}
                accessibilityLabel={t('common.delete')}
              />
            </View>
          </View>
        );
      })}

      {/* Add subtask form */}
      <View style={styles.addSubtaskRow}>
        <TextInput
          value={newSubtaskTitle}
          onChangeText={setNewSubtaskTitle}
          placeholder={t('tasks.addSubtask')}
          mode="flat"
          dense
          style={{ flex: 1, backgroundColor: 'transparent' }}
          onSubmitEditing={addSubtask}
          accessibilityLabel={t('tasks.addSubtask')}
        />
      </View>

      {/* Type & Assignee selectors for new subtask */}
      <View style={styles.subtaskOptions}>
        <View style={styles.subtaskOptionGroup}>
          <Text
            variant="labelSmall"
            style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}
          >
            {t('tasks.subtaskType')}
          </Text>
          <View style={{ flexDirection: 'row', gap: spacing.xs }}>
            <Chip
              compact
              selected={newSubtaskType === 'mental'}
              onPress={() => setNewSubtaskType('mental')}
              style={[
                styles.miniChip,
                newSubtaskType === 'mental' && { backgroundColor: colors.mentalLoad },
              ]}
              textStyle={styles.miniChipText}
              showSelectedCheck={false}
            >
              🧠 {t('tasks.mental')}
            </Chip>
            <Chip
              compact
              selected={newSubtaskType === 'physical'}
              onPress={() => setNewSubtaskType('physical')}
              style={[
                styles.miniChip,
                newSubtaskType === 'physical' && { backgroundColor: colors.physicalLoad },
              ]}
              textStyle={styles.miniChipText}
              showSelectedCheck={false}
            >
              💪 {t('tasks.physical')}
            </Chip>
          </View>
        </View>
        <View style={styles.subtaskOptionGroup}>
          <Text
            variant="labelSmall"
            style={{ color: theme.colors.onSurfaceVariant, marginBottom: 4 }}
          >
            {t('tasks.assignSubtask')}
          </Text>
          <View style={{ flexDirection: 'row', gap: spacing.xs }}>
            <Chip
              compact
              selected={newSubtaskAssignee === 'anyone'}
              onPress={() => setNewSubtaskAssignee('anyone')}
              style={[
                styles.miniChip,
                newSubtaskAssignee === 'anyone' && { backgroundColor: colors.primary + '20' },
              ]}
              textStyle={styles.miniChipText}
              showSelectedCheck={false}
            >
              {t('assignment.anyone')}
            </Chip>
            <Chip
              compact
              selected={newSubtaskAssignee === 'me'}
              onPress={() => setNewSubtaskAssignee('me')}
              style={[
                styles.miniChip,
                newSubtaskAssignee === 'me' && { backgroundColor: colors.primary + '20' },
              ]}
              textStyle={styles.miniChipText}
              showSelectedCheck={false}
            >
              {userName}
            </Chip>
            {hasPartner ? (
              <Chip
                compact
                selected={newSubtaskAssignee === 'partner'}
                onPress={() => setNewSubtaskAssignee('partner')}
                style={[
                  styles.miniChip,
                  newSubtaskAssignee === 'partner' && { backgroundColor: colors.primary + '20' },
                ]}
                textStyle={styles.miniChipText}
                showSelectedCheck={false}
              >
                {partnerName}
              </Chip>
            ) : null}
          </View>
        </View>
        {newSubtaskTitle.trim().length > 0 ? (
          <Button
            mode="contained"
            compact
            onPress={addSubtask}
            style={{ alignSelf: 'flex-end', marginTop: spacing.xs }}
            accessibilityLabel={t('tasks.addSubtask')}
          >
            {t('tasks.addSubtask')}
          </Button>
        ) : null}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  subtaskItem: {
    marginBottom: spacing.xs,
  },
  subtaskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,
  },
  subtaskBadges: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginLeft: 4,
    marginTop: 2,
  },
  badgeChip: {
    height: 24,
  },
  badgeText: {
    fontSize: 10,
    lineHeight: 14,
  },
  addSubtaskRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subtaskOptions: {
    marginLeft: spacing.md,
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  subtaskOptionGroup: {
    gap: 2,
  },
  miniChip: {
    height: 28,
  },
  miniChipText: {
    fontSize: 11,
  },
});
