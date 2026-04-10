import React, { useState, useMemo, useCallback } from 'react';
import { View, StyleSheet, FlatList, Pressable } from 'react-native';
import { Text, Searchbar, useTheme, IconButton, Chip, Portal, Modal } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { colors, spacing, borderRadius } from '@/src/theme';
import {
  TASK_TEMPLATE_CLUSTERS,
  type TaskTemplateCluster,
  type TaskTemplate,
  type TaskTemplateSubtask,
} from '@/src/data/householdTemplates';
import {
  CLUSTER_NAMES_PT,
  TASK_NAMES_PT,
  SUBTASK_TITLES_PT,
  SUBTASK_DESCRIPTIONS_PT,
} from '@/src/data/householdTemplatesPt';

// Cluster card height: padding (12*2) + content row (~28px) = ~52px
const CLUSTER_ITEM_HEIGHT = 52;

interface TaskTemplatePickerProps {
  visible: boolean;
  onDismiss: () => void;
  onSelectTemplate: (template: TaskTemplate, clusterName: string) => void;
}

/** Get translated cluster name (Portuguese when locale starts with 'pt', else English fallback). */
function tCluster(cluster: TaskTemplateCluster, lang: string): string {
  if (lang.startsWith('pt')) return CLUSTER_NAMES_PT[cluster.id] ?? cluster.name;
  return cluster.name;
}

/** Get translated task name. */
function tTask(task: TaskTemplate, lang: string): string {
  if (lang.startsWith('pt')) return TASK_NAMES_PT[task.id] ?? task.name;
  return task.name;
}

/** Get translated subtask title. */
function tSubtask(st: TaskTemplateSubtask, lang: string): string {
  if (lang.startsWith('pt')) return SUBTASK_TITLES_PT[st.title] ?? st.title;
  return st.title;
}

/** Get translated subtask description. */
function tDescription(st: TaskTemplateSubtask, lang: string): string {
  if (lang.startsWith('pt')) return SUBTASK_DESCRIPTIONS_PT[st.description] ?? st.description;
  return st.description;
}

export function TaskTemplatePicker({
  visible,
  onDismiss,
  onSelectTemplate,
}: TaskTemplatePickerProps) {
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCluster, setSelectedCluster] = useState<TaskTemplateCluster | null>(null);
  const [expandedSubtaskKey, setExpandedSubtaskKey] = useState<string | null>(null);

  const handleDismiss = useCallback(() => {
    setSearchQuery('');
    setSelectedCluster(null);
    setExpandedSubtaskKey(null);
    onDismiss();
  }, [onDismiss]);

  const handleSelectTemplate = useCallback(
    (template: TaskTemplate, clusterName: string) => {
      onSelectTemplate(template, clusterName);
      setSearchQuery('');
      setSelectedCluster(null);
    },
    [onSelectTemplate],
  );

  // Filter clusters/tasks based on search (searches both EN and translated names)
  const filteredClusters = useMemo(() => {
    if (!searchQuery.trim()) return TASK_TEMPLATE_CLUSTERS;
    const q = searchQuery.toLowerCase();
    return TASK_TEMPLATE_CLUSTERS.map((cluster) => ({
      ...cluster,
      tasks: cluster.tasks.filter(
        (task) =>
          task.name.toLowerCase().includes(q) ||
          tTask(task, lang).toLowerCase().includes(q) ||
          cluster.name.toLowerCase().includes(q) ||
          tCluster(cluster, lang).toLowerCase().includes(q) ||
          task.subtasks.some(
            (st) =>
              st.title.toLowerCase().includes(q) || tSubtask(st, lang).toLowerCase().includes(q),
          ),
      ),
    })).filter((cluster) => cluster.tasks.length > 0);
  }, [searchQuery, lang]);

  // Flat list of all matching tasks when searching
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const results: { template: TaskTemplate; clusterName: string; clusterIcon: string }[] = [];
    for (const cluster of filteredClusters) {
      for (const task of cluster.tasks) {
        results.push({
          template: task,
          clusterName: tCluster(cluster, lang),
          clusterIcon: cluster.icon,
        });
      }
    }
    return results;
  }, [searchQuery, filteredClusters, lang]);

  const renderClusterItem = useCallback(
    ({ item }: { item: TaskTemplateCluster }) => {
      const name = tCluster(item, lang);
      return (
        <Pressable
          style={[styles.clusterCard, { backgroundColor: theme.colors.surface }]}
          onPress={() => setSelectedCluster(item)}
          accessibilityRole="button"
          accessibilityLabel={`${name}, ${item.tasks.length} tasks`}
        >
          <Text style={styles.clusterIcon}>{item.icon}</Text>
          <View style={styles.clusterInfo}>
            <Text variant="titleSmall" style={{ color: theme.colors.onSurface }} numberOfLines={2}>
              {name}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {t('templates.subtasksIncluded', { count: item.tasks.length })}{' '}
              {item.tasks.length === 1 ? 'task' : 'tasks'}
            </Text>
          </View>
          <IconButton icon="chevron-right" size={20} />
        </Pressable>
      );
    },
    [theme, t, lang],
  );

  const renderTaskItem = useCallback(
    ({ item }: { item: TaskTemplate }) => {
      const clusterName = selectedCluster ? tCluster(selectedCluster, lang) : '';
      const taskName = tTask(item, lang);
      return (
        <Pressable
          style={[styles.taskCard, { backgroundColor: theme.colors.surface }]}
          onPress={() => handleSelectTemplate(item, clusterName)}
          accessibilityRole="button"
          accessibilityLabel={`${taskName}, ${item.subtasks.length} subtasks`}
        >
          <View style={styles.taskInfo}>
            <Text variant="titleSmall" style={{ color: theme.colors.onSurface }} numberOfLines={2}>
              {taskName}
            </Text>
            <View style={styles.taskMeta}>
              <Chip compact style={styles.metaChip} textStyle={styles.metaChipText}>
                {item.frequency}
              </Chip>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {t('templates.subtasksIncluded', { count: item.subtasks.length })}
              </Text>
            </View>
            {/* Subtask list with expandable descriptions */}
            <View style={styles.subtaskPreview}>
              {item.subtasks.map((st, i) => {
                const key = `${item.id}-${i}`;
                const isExpanded = expandedSubtaskKey === key;
                return (
                  <Pressable key={i} onPress={() => setExpandedSubtaskKey(isExpanded ? null : key)}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text
                        variant="bodySmall"
                        style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}
                        numberOfLines={isExpanded ? undefined : 1}
                      >
                        {st.type === 'mental' ? '🧠' : '💪'} {tSubtask(st, lang)}
                      </Text>
                      <Text style={{ fontSize: 10, color: theme.colors.onSurfaceVariant }}>
                        {isExpanded ? '▲' : '▼'}
                      </Text>
                    </View>
                    {isExpanded ? (
                      <Text
                        variant="bodySmall"
                        style={{
                          color: theme.colors.onSurfaceVariant,
                          fontStyle: 'italic',
                          marginLeft: 20,
                          marginTop: 2,
                          marginBottom: 4,
                        }}
                      >
                        {tDescription(st, lang)}
                      </Text>
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
          </View>
          <IconButton icon="plus-circle" iconColor={colors.primary} size={24} />
        </Pressable>
      );
    },
    [theme, t, handleSelectTemplate, selectedCluster, lang, expandedSubtaskKey],
  );

  const renderSearchResult = useCallback(
    ({ item }: { item: { template: TaskTemplate; clusterName: string; clusterIcon: string } }) => (
      <Pressable
        style={[styles.taskCard, { backgroundColor: theme.colors.surface }]}
        onPress={() => handleSelectTemplate(item.template, item.clusterName)}
        accessibilityRole="button"
      >
        <View style={styles.taskInfo}>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {item.clusterIcon} {item.clusterName}
          </Text>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface }} numberOfLines={2}>
            {tTask(item.template, lang)}
          </Text>
          <View style={styles.taskMeta}>
            <Chip compact style={styles.metaChip} textStyle={styles.metaChipText}>
              {item.template.frequency}
            </Chip>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {t('templates.subtasksIncluded', { count: item.template.subtasks.length })}
            </Text>
          </View>
        </View>
        <IconButton icon="plus-circle" iconColor={colors.primary} size={24} />
      </Pressable>
    ),
    [theme, t, handleSelectTemplate, lang],
  );

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={handleDismiss}
        contentContainerStyle={[styles.modal, { backgroundColor: theme.colors.background }]}
      >
        {/* Header */}
        <View style={styles.header}>
          {selectedCluster ? (
            <IconButton
              icon="arrow-left"
              size={20}
              onPress={() => setSelectedCluster(null)}
              accessibilityLabel={t('templates.backToCategories')}
            />
          ) : (
            <View style={{ width: 40 }} />
          )}
          <Text
            variant="titleMedium"
            style={{ color: theme.colors.onSurface, flex: 1, textAlign: 'center' }}
          >
            {selectedCluster
              ? selectedCluster.icon + ' ' + tCluster(selectedCluster, lang)
              : t('templates.pickCluster')}
          </Text>
          <IconButton
            icon="close"
            size={20}
            onPress={handleDismiss}
            accessibilityLabel={t('common.close')}
          />
        </View>

        {/* Search */}
        {!selectedCluster ? (
          <Searchbar
            placeholder={t('templates.searchPlaceholder')}
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={[styles.searchbar, { backgroundColor: theme.colors.surfaceVariant }]}
            inputStyle={styles.searchInput}
          />
        ) : null}

        {/* Content */}
        {searchResults ? (
          <FlatList
            data={searchResults}
            keyExtractor={(item) => item.template.id}
            renderItem={renderSearchResult}
            contentContainerStyle={styles.list}
            ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
          />
        ) : selectedCluster ? (
          <FlatList
            data={selectedCluster.tasks}
            keyExtractor={(item) => item.id}
            renderItem={renderTaskItem}
            contentContainerStyle={styles.list}
            ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
          />
        ) : (
          <FlatList
            data={filteredClusters}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderClusterItem}
            contentContainerStyle={styles.list}
            ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
            getItemLayout={(_data, index) => ({
              length: CLUSTER_ITEM_HEIGHT,
              offset: (CLUSTER_ITEM_HEIGHT + spacing.sm) * index,
              index,
            })}
          />
        )}
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: spacing.lg,
    borderRadius: borderRadius.lg,
    maxHeight: '85%',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  searchbar: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    elevation: 0,
    borderRadius: borderRadius.sm,
  },
  searchInput: {
    fontSize: 14,
  },
  list: {
    padding: spacing.lg,
  },
  clusterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    elevation: 1,
  },
  clusterIcon: {
    fontSize: 28,
    marginRight: spacing.md,
  },
  clusterInfo: {
    flex: 1,
    gap: 2,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    elevation: 1,
  },
  taskInfo: {
    flex: 1,
    gap: 4,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 2,
  },
  metaChip: {
    height: 24,
  },
  metaChipText: {
    fontSize: 10,
    lineHeight: 14,
  },
  subtaskPreview: {
    marginTop: spacing.xs,
    gap: 2,
  },
});
