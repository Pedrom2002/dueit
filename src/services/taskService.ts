import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  query,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  writeBatch,
  deleteField,
  type DocumentData,
  where,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { db } from './firebase';
import { withCircuitBreaker } from '@/src/utils/withRetry';
import { encryptField, decryptField } from './cryptoService';
import type { Task, TaskStatus } from '@/src/types';

/** Dangerous keys that could cause prototype pollution. */
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/** Recursively strips undefined values and unsafe keys from an object/array (Firestore rejects them). */
function stripUndefined(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(stripUndefined);
  if (
    obj !== null &&
    typeof obj === 'object' &&
    !(obj instanceof Date) &&
    !(obj instanceof Timestamp)
  ) {
    return Object.fromEntries(
      Object.entries(obj as Record<string, unknown>)
        .filter(([k, v]) => v !== undefined && !UNSAFE_KEYS.has(k))
        .map(([k, v]) => [k, stripUndefined(v)]),
    );
  }
  return obj;
}

/** Converts a Firestore document to a typed Task object with safe defaults. Decrypts encrypted fields. */
function docToTask(id: string, data: DocumentData): Task {
  const coupleId = data.coupleId ?? '';
  return {
    id,
    coupleId,
    categoryId: data.categoryId ?? '',
    subcategoryId: data.subcategoryId,
    title: data.title ?? '',
    description: decryptField(data.description, coupleId),
    status: data.status ?? 'pending',
    priority: data.priority ?? 'none',
    dueDate: data.dueDate?.toDate() ?? undefined,
    dueTime: data.dueTime,
    reminderMinutesBefore: data.reminderMinutesBefore,
    createdBy: data.createdBy ?? '',
    assignedTo: data.assignedTo,
    completedBy: data.completedBy,
    completedAt: data.completedAt?.toDate() ?? undefined,
    completionNote: decryptField(data.completionNote, coupleId),
    sortOrder: data.sortOrder ?? 0,
    isRecurring: data.isRecurring ?? false,
    recurrenceRule: data.recurrenceRule,
    subtasks: data.subtasks ?? [],
    createdAt: data.createdAt?.toDate() ?? new Date(),
    updatedAt: data.updatedAt?.toDate() ?? new Date(),
  };
}

/** Returns the Firestore collection reference for a couple's tasks. */
function tasksRef(coupleId: string) {
  return collection(db, 'couples', coupleId, 'tasks');
}

const PAGE_SIZE = 50;

/** Fetches tasks for a couple with cursor-based pagination. */
export async function fetchTasks(
  coupleId: string,
  cursor?: QueryDocumentSnapshot,
): Promise<{ tasks: Task[]; lastDoc: QueryDocumentSnapshot | null; hasMore: boolean }> {
  let q = query(tasksRef(coupleId), orderBy('createdAt', 'desc'), limit(PAGE_SIZE));
  if (cursor) q = query(q, startAfter(cursor));
  const snapshot = await getDocs(q);
  const tasks = snapshot.docs.map((d) => docToTask(d.id, d.data()));
  const lastDoc = snapshot.docs[snapshot.docs.length - 1] ?? null;
  return { tasks, lastDoc, hasMore: snapshot.docs.length === PAGE_SIZE };
}

/** Fetches all tasks (used by real-time subscription initial load). */
export async function fetchAllTasks(coupleId: string): Promise<Task[]> {
  const q = query(tasksRef(coupleId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => docToTask(d.id, d.data()));
}

/** Maximum tasks to subscribe to via real-time listener. Prevents unbounded reads for couples with extensive history. */
const SUBSCRIBE_LIMIT = 500;

/** Subscribes to real-time task updates with a cap. Returns an unsubscribe function. */
export function subscribeTasks(
  coupleId: string,
  onData: (tasks: Task[]) => void,
  onError: (error: Error) => void,
) {
  const q = query(tasksRef(coupleId), orderBy('createdAt', 'desc'), limit(SUBSCRIBE_LIMIT));
  return onSnapshot(
    q,
    (snapshot) => {
      const tasks = snapshot.docs.map((d) => docToTask(d.id, d.data()));
      onData(tasks);
    },
    onError,
  );
}

/** Creates a new task in Firestore. Converts Date fields to Timestamps. Returns the new document ID. */
export async function createTask(
  coupleId: string,
  task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>,
) {
  if (!coupleId || !task.title?.trim()) {
    throw new Error('coupleId and title are required');
  }
  if (task.title.length > 200) {
    throw new Error('Title must not exceed 200 characters');
  }
  const { dueDate, completedAt, ...rest } = task;
  // Encrypt sensitive fields before writing
  if (rest.description) rest.description = encryptField(rest.description, coupleId);
  if (rest.completionNote) rest.completionNote = encryptField(rest.completionNote, coupleId);
  // Deep-clean undefined fields — Firestore rejects them at any depth
  const cleaned = stripUndefined(rest) as Record<string, unknown>;
  const ref = await withCircuitBreaker('firestore', () =>
    addDoc(tasksRef(coupleId), {
      ...cleaned,
      dueDate: dueDate ? Timestamp.fromDate(dueDate) : null,
      completedAt: completedAt ? Timestamp.fromDate(completedAt) : null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }),
  );
  return ref.id;
}

/** Updates an existing task. Converts Date fields to Timestamps and sets updatedAt. */
export async function updateTask(coupleId: string, taskId: string, updates: Partial<Task>) {
  // Encrypt sensitive fields before writing
  if (updates.description !== undefined) {
    updates = { ...updates, description: encryptField(updates.description, coupleId) };
  }
  if (updates.completionNote !== undefined) {
    updates = { ...updates, completionNote: encryptField(updates.completionNote, coupleId) };
  }
  const docRef = doc(db, 'couples', coupleId, 'tasks', taskId);
  const payload: Record<string, unknown> = {
    ...(stripUndefined(updates) as Record<string, unknown>),
    updatedAt: serverTimestamp(),
  };
  // Remove id from payload
  delete payload.id;
  // Convert dates to Firestore Timestamps; use deleteField() for cleared dates
  if (updates.dueDate) payload.dueDate = Timestamp.fromDate(updates.dueDate);
  if (updates.dueDate === undefined && 'dueDate' in updates) payload.dueDate = deleteField();
  if (updates.completedAt) payload.completedAt = Timestamp.fromDate(updates.completedAt);
  if (updates.completedAt === undefined && 'completedAt' in updates)
    payload.completedAt = deleteField();
  await withCircuitBreaker('firestore', () => updateDoc(docRef, payload));
}

/** Permanently deletes a task from Firestore. */
export async function deleteTask(coupleId: string, taskId: string) {
  await withCircuitBreaker('firestore', () =>
    deleteDoc(doc(db, 'couples', coupleId, 'tasks', taskId)),
  );
}

/** Maximum operations per Firestore writeBatch (500 limit, 450 for safety margin). */
const BATCH_CHUNK_SIZE = 450;

/** Batch-updates sortOrder for multiple tasks. Splits into chunks of 450 to stay within Firestore's 500-operation limit. */
export async function batchUpdateSortOrder(
  coupleId: string,
  updates: { taskId: string; sortOrder: number }[],
) {
  for (let i = 0; i < updates.length; i += BATCH_CHUNK_SIZE) {
    const chunk = updates.slice(i, i + BATCH_CHUNK_SIZE);
    const batch = writeBatch(db);
    for (const { taskId, sortOrder } of chunk) {
      const docRef = doc(db, 'couples', coupleId, 'tasks', taskId);
      batch.update(docRef, { sortOrder, updatedAt: serverTimestamp() });
    }
    await withCircuitBreaker('firestore', () => batch.commit());
  }
}

/** Deletes all tasks with the given title within a couple. Returns the count of deleted tasks. */
export async function batchDeleteByTitle(coupleId: string, title: string): Promise<number> {
  if (!coupleId || !title || title.length > 200) return 0;
  const q = query(tasksRef(coupleId), where('title', '==', title));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return 0;

  for (let i = 0; i < snapshot.docs.length; i += BATCH_CHUNK_SIZE) {
    const chunk = snapshot.docs.slice(i, i + BATCH_CHUNK_SIZE);
    const batch = writeBatch(db);
    for (const d of chunk) {
      batch.delete(d.ref);
    }
    await withCircuitBreaker('firestore', () => batch.commit());
  }
  return snapshot.docs.length;
}

/** Toggles a task between pending and completed status. Sets completedBy/completedAt accordingly. */
export async function toggleTaskComplete(
  coupleId: string,
  taskId: string,
  userId: string,
  currentStatus: TaskStatus,
) {
  const isCompleting = currentStatus !== 'completed';
  const payload: Record<string, unknown> = {
    status: isCompleting ? 'completed' : 'pending',
    updatedAt: serverTimestamp(),
  };
  if (isCompleting) {
    payload.completedBy = userId;
    payload.completedAt = Timestamp.fromDate(new Date());
  } else {
    payload.completedBy = deleteField();
    payload.completedAt = deleteField();
  }
  const docRef = doc(db, 'couples', coupleId, 'tasks', taskId);
  await withCircuitBreaker('firestore', () => updateDoc(docRef, payload));
}
