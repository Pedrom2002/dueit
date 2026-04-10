/**
 * Generates householdTemplates.ts from the COMPLETE xlsx database.
 * Run: node scripts/generate_templates.js
 */
const cp = require('child_process');
const fs = require('fs');
const path = require('path');

// Read xlsx
const raw = cp.execSync('npx xlsx-cli "Household_Management_Database_COMPLETE.xlsx"', {
  encoding: 'utf8',
  cwd: path.resolve(__dirname, '..'),
});

// Simple CSV parser that handles quoted fields
function parseCSVLine(line) {
  const fields = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      fields.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  fields.push(current.trim());
  return fields;
}

const lines = raw.split('\n').slice(2); // skip sheet name + header

// Parse all rows
const rows = [];
for (const line of lines) {
  if (!line.trim()) continue;
  const cols = parseCSVLine(line);
  const clusterId = parseInt(cols[0], 10);
  if (isNaN(clusterId)) continue;
  rows.push({
    clusterId,
    clusterName: cols[1] || '',
    taskName: cols[2] || '',
    frequency: cols[3] || '',
    frequencyDetail: cols[4] || '',
    subtaskTitle: cols[5] || '',
    loadType: (cols[6] || '').toLowerCase(),
    subtaskDescription: cols[7] || '',
    burnoutRisk: (cols[8] || '').toLowerCase(),
    estMinutes: parseInt(cols[11], 10) || 0,
    ageRange: cols[12] || '',
  });
}

console.log(`Parsed ${rows.length} rows`);

// Group into clusters -> tasks -> subtasks
const clustersMap = new Map();
for (const row of rows) {
  if (!clustersMap.has(row.clusterId)) {
    clustersMap.set(row.clusterId, {
      id: row.clusterId,
      name: row.clusterName,
      tasks: new Map(),
    });
  }
  const cluster = clustersMap.get(row.clusterId);
  const taskKey = row.taskName;
  if (!cluster.tasks.has(taskKey)) {
    cluster.tasks.set(taskKey, {
      name: row.taskName,
      frequency: row.frequency,
      subtasks: [],
    });
  }
  if (row.subtaskTitle) {
    cluster.tasks.get(taskKey).subtasks.push({
      title: row.subtaskTitle,
      type: row.loadType === 'mental' ? 'mental' : 'physical',
      description: row.subtaskDescription,
      burnoutRisk: ['critical', 'high', 'medium', 'low'].includes(row.burnoutRisk) ? row.burnoutRisk : 'medium',
    });
  }
}

// Map frequency to suggested recurrence
function freqToRecurrence(freq) {
  const f = freq.toLowerCase();
  if (f === 'daily' || f.includes('daily')) return 'daily';
  if (f === 'weekly' || f.includes('weekly')) return 'weekly';
  if (f === 'monthly' || f.includes('monthly')) return 'monthly';
  if (f === 'annual' || f === 'yearly' || f.includes('annual')) return 'yearly';
  return null;
}

// Map frequency to suggested priority
function freqToPriority(freq) {
  const f = freq.toLowerCase();
  if (f === 'daily') return 'medium';
  if (f === 'weekly') return 'medium';
  if (f === 'monthly') return 'low';
  return 'low';
}

// Cluster icons
const CLUSTER_ICONS = {
  1: '📋', 2: '👶', 3: '🏥', 4: '👕', 5: '📚', 6: '❤️',
  7: '🍽️', 8: '🍳', 9: '🧹', 10: '🧼', 11: '👔', 12: '🔧',
  13: '📄', 14: '💊', 15: '🤝', 16: '🐾', 17: '💻', 18: '🚨',
  19: '🚗', 20: '📱', 21: '🧘', 22: '🎉', 23: '🌦️', 24: '🔨',
  25: '♻️', 26: '📦', 27: '🤰', 28: '✈️', 29: '🏠', 30: '🏡',
  31: '💰', 32: '🧑‍🎓', 33: '🎯', 34: '🏠', 35: '♿', 36: '👴',
  37: '👨‍👩‍👧', 38: '🕊️',
};

// Escape string for TypeScript
function esc(s) {
  return s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

// Generate TypeScript
let ts = `// Auto-generated from Household Management Database COMPLETE
// Do not edit manually — run: node scripts/generate_templates.js

import type { SubtaskType, TaskPriority } from '@/src/types';

export type BurnoutRisk = 'critical' | 'high' | 'medium' | 'low';

export interface TaskTemplateSubtask {
  title: string;
  type: SubtaskType;
  description: string;
  burnoutRisk: BurnoutRisk;
}

export interface TaskTemplate {
  id: string;
  name: string;
  frequency: string;
  suggestedRecurrence: 'daily' | 'weekly' | 'monthly' | 'yearly' | null;
  suggestedPriority: TaskPriority;
  subtasks: TaskTemplateSubtask[];
}

export interface TaskTemplateCluster {
  id: number;
  name: string;
  icon: string;
  tasks: TaskTemplate[];
}

export const TASK_TEMPLATE_CLUSTERS: TaskTemplateCluster[] = [\n`;

let totalTasks = 0;
let totalSubtasks = 0;

const sortedClusters = [...clustersMap.entries()].sort((a, b) => a[0] - b[0]);
for (const [clusterId, cluster] of sortedClusters) {
  const icon = CLUSTER_ICONS[clusterId] || '📌';
  ts += `  {\n    id: ${clusterId},\n    name: "${esc(cluster.name)}",\n    icon: "${icon}",\n    tasks: [\n`;

  let taskIdx = 0;
  for (const [, task] of cluster.tasks) {
    const tplId = `tpl-${clusterId}-${taskIdx}`;
    const rec = freqToRecurrence(task.frequency);
    const pri = freqToPriority(task.frequency);
    ts += `      {\n        id: "${tplId}",\n        name: "${esc(task.name)}",\n        frequency: "${esc(task.frequency)}",\n`;
    ts += `        suggestedRecurrence: ${rec ? `"${rec}"` : 'null'},\n`;
    ts += `        suggestedPriority: "${pri}",\n`;
    ts += `        subtasks: [\n`;
    for (const st of task.subtasks) {
      ts += `          {\n            title: "${esc(st.title)}",\n            type: "${st.type}",\n`;
      ts += `            description: "${esc(st.description)}",\n            burnoutRisk: "${st.burnoutRisk}",\n          },\n`;
      totalSubtasks++;
    }
    ts += `        ],\n      },\n`;
    taskIdx++;
    totalTasks++;
  }

  ts += `    ],\n  },\n`;
}

ts += `];\n`;

const outPath = path.resolve(__dirname, '..', 'src', 'data', 'householdTemplates.ts');
fs.writeFileSync(outPath, ts);
console.log(`Generated ${outPath}`);
console.log(`${sortedClusters.length} clusters, ${totalTasks} tasks, ${totalSubtasks} subtasks`);
