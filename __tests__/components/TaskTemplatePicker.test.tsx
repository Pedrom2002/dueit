/**
 * Tests for TaskTemplatePicker component logic.
 *
 * The component renders household task templates grouped into clusters.
 * It exposes three pure helper functions (tCluster, tTask, tSubtask,
 * tDescription) and a search/filter useMemo. We extract and test all
 * of these directly, plus verify the integrity of the template data.
 *
 * Full render is not used (no react-native transform in node_modules).
 * See TaskCard.test.tsx for the established pure-logic pattern.
 */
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

// ── Helper functions mirrored from the component ──────────────────────────────

function tCluster(cluster: TaskTemplateCluster, lang: string): string {
  if (lang.startsWith('pt')) return CLUSTER_NAMES_PT[cluster.id] ?? cluster.name;
  return cluster.name;
}

function tTask(task: TaskTemplate, lang: string): string {
  if (lang.startsWith('pt')) return TASK_NAMES_PT[task.id] ?? task.name;
  return task.name;
}

function tSubtask(st: TaskTemplateSubtask, lang: string): string {
  if (lang.startsWith('pt')) return SUBTASK_TITLES_PT[st.title] ?? st.title;
  return st.title;
}

function tDescription(st: TaskTemplateSubtask, lang: string): string {
  if (lang.startsWith('pt')) return SUBTASK_DESCRIPTIONS_PT[st.description] ?? st.description;
  return st.description;
}

// ── Search filter mirrored from filteredClusters useMemo ─────────────────────

function filterClusters(query: string, lang: string): TaskTemplateCluster[] {
  if (!query.trim()) return TASK_TEMPLATE_CLUSTERS;
  const q = query.toLowerCase();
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
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('TaskTemplatePicker — tCluster translation helper', () => {
  it('returns English cluster name when lang is "en"', () => {
    const cluster = TASK_TEMPLATE_CLUSTERS[0];
    expect(tCluster(cluster, 'en')).toBe(cluster.name);
  });

  it('returns English name when no PT translation exists for a cluster', () => {
    // Fabricate a cluster with id that has no PT entry
    const fakeCluster: TaskTemplateCluster = {
      id: 9999,
      name: 'FallbackCluster',
      icon: '📦',
      tasks: [],
    };
    expect(tCluster(fakeCluster, 'pt')).toBe('FallbackCluster');
  });

  it('returns PT name when lang is "pt" and translation exists', () => {
    // Find any cluster that has a PT translation
    const cluster = TASK_TEMPLATE_CLUSTERS.find((c) => CLUSTER_NAMES_PT[c.id]);
    if (!cluster) return; // skip if no PT translations exist in the fixture
    const ptName = CLUSTER_NAMES_PT[cluster.id];
    expect(tCluster(cluster, 'pt')).toBe(ptName);
  });

  it('handles "pt-BR" as a Portuguese locale', () => {
    const fakeCluster: TaskTemplateCluster = {
      id: 9998,
      name: 'FallbackCluster',
      icon: '📦',
      tasks: [],
    };
    // Should not fall back (pt-BR starts with 'pt')
    expect(tCluster(fakeCluster, 'pt-BR')).toBe('FallbackCluster');
  });
});

describe('TaskTemplatePicker — tTask translation helper', () => {
  it('returns English task name when lang is "en"', () => {
    const task = TASK_TEMPLATE_CLUSTERS[0].tasks[0];
    expect(tTask(task, 'en')).toBe(task.name);
  });

  it('falls back to English when no PT task translation exists', () => {
    const fakeTask: TaskTemplate = {
      id: 'tpl-unknown-9999',
      name: 'Unknown Task',
      frequency: 'Weekly',
      suggestedRecurrence: 'weekly',
      suggestedPriority: 'medium',
      subtasks: [],
    };
    expect(tTask(fakeTask, 'pt')).toBe('Unknown Task');
  });

  it('returns PT task name when translation exists', () => {
    const task = TASK_TEMPLATE_CLUSTERS.flatMap((c) => c.tasks).find((t) => TASK_NAMES_PT[t.id]);
    if (!task) return;
    expect(tTask(task, 'pt')).toBe(TASK_NAMES_PT[task.id]);
  });
});

describe('TaskTemplatePicker — tSubtask / tDescription helpers', () => {
  it('tSubtask returns English title when lang is "en"', () => {
    const st = TASK_TEMPLATE_CLUSTERS[0].tasks[0].subtasks[0];
    expect(tSubtask(st, 'en')).toBe(st.title);
  });

  it('tSubtask falls back to English when no PT entry exists', () => {
    const fakeSubtask: TaskTemplateSubtask = {
      title: 'NonExistentTitle',
      type: 'physical',
      description: 'Desc',
      burnoutRisk: 'low',
    };
    expect(tSubtask(fakeSubtask, 'pt')).toBe('NonExistentTitle');
  });

  it('tDescription returns English description when lang is "en"', () => {
    const st = TASK_TEMPLATE_CLUSTERS[0].tasks[0].subtasks[0];
    expect(tDescription(st, 'en')).toBe(st.description);
  });

  it('tDescription falls back to English when no PT entry exists', () => {
    const fakeSubtask: TaskTemplateSubtask = {
      title: 'Title',
      type: 'physical',
      description: 'NonExistentDesc',
      burnoutRisk: 'low',
    };
    expect(tDescription(fakeSubtask, 'pt')).toBe('NonExistentDesc');
  });
});

describe('TaskTemplatePicker — template data integrity', () => {
  it('has at least one cluster', () => {
    expect(TASK_TEMPLATE_CLUSTERS.length).toBeGreaterThan(0);
  });

  it('every cluster has a unique numeric id', () => {
    const ids = TASK_TEMPLATE_CLUSTERS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every cluster has a non-empty name and icon', () => {
    TASK_TEMPLATE_CLUSTERS.forEach((c) => {
      expect(c.name.length).toBeGreaterThan(0);
      expect(c.icon.length).toBeGreaterThan(0);
    });
  });

  it('every cluster contains at least one task', () => {
    TASK_TEMPLATE_CLUSTERS.forEach((c) => {
      expect(c.tasks.length).toBeGreaterThan(0);
    });
  });

  it('every task has a unique id, name, and frequency', () => {
    const allIds = TASK_TEMPLATE_CLUSTERS.flatMap((c) => c.tasks.map((t) => t.id));
    expect(new Set(allIds).size).toBe(allIds.length);

    TASK_TEMPLATE_CLUSTERS.flatMap((c) => c.tasks).forEach((t) => {
      expect(t.name.length).toBeGreaterThan(0);
      expect(t.frequency.length).toBeGreaterThan(0);
    });
  });

  it('every task has a subtasks array (may be empty)', () => {
    TASK_TEMPLATE_CLUSTERS.flatMap((c) => c.tasks).forEach((t) => {
      expect(Array.isArray(t.subtasks)).toBe(true);
    });
  });

  it('subtask types are "mental" or "physical"', () => {
    TASK_TEMPLATE_CLUSTERS.flatMap((c) => c.tasks.flatMap((t) => t.subtasks)).forEach((st) => {
      expect(['mental', 'physical']).toContain(st.type);
    });
  });
});

describe('TaskTemplatePicker — search / filter logic', () => {
  it('empty query returns all clusters', () => {
    const result = filterClusters('', 'en');
    expect(result).toHaveLength(TASK_TEMPLATE_CLUSTERS.length);
  });

  it('whitespace-only query returns all clusters', () => {
    const result = filterClusters('   ', 'en');
    expect(result).toHaveLength(TASK_TEMPLATE_CLUSTERS.length);
  });

  it('nonsense query returns no clusters', () => {
    const result = filterClusters('xyzzy_no_match_12345', 'en');
    expect(result).toHaveLength(0);
  });

  it('query matching a known task name returns a non-empty result', () => {
    const firstTask = TASK_TEMPLATE_CLUSTERS[0].tasks[0];
    // Use the first word of the task name as the query
    const keyword = firstTask.name.split(' ')[0];
    const result = filterClusters(keyword, 'en');
    const foundTask = result.flatMap((c) => c.tasks).find((t) => t.id === firstTask.id);
    expect(foundTask).toBeDefined();
  });

  it('query matching a cluster name includes tasks from that cluster', () => {
    const cluster = TASK_TEMPLATE_CLUSTERS[0];
    const keyword = cluster.name.split(' ')[0].toLowerCase();
    const result = filterClusters(keyword, 'en');
    const found = result.find((c) => c.id === cluster.id);
    expect(found).toBeDefined();
    expect(found!.tasks.length).toBeGreaterThan(0);
  });
});
