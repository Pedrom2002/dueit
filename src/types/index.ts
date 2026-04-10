// ==================== User ====================
export interface User {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  coupleId?: string;
  expoPushToken?: string;
  fcmToken?: string;
  timezone: string;
  createdAt: Date;
}

// ==================== Couple ====================
export type CoupleStatus = 'pending' | 'active' | 'dissolved';

export interface Couple {
  id: string;
  user1Id: string;
  user2Id?: string;
  inviteCode: string;
  status: CoupleStatus;
  coupleSalt?: string;
  keyVerifier?: string;
  /** KDF algorithm version: 1 = PBKDF2, 2 = Argon2id + pepper. Defaults to 1 for pre-migration docs. */
  kdfVersion?: 1 | 2;
  createdAt: Date;
}

// ==================== Category ====================
export interface Category {
  id: string;
  coupleId: string;
  name: string;
  icon: string;
  color: string;
  sortOrder: number;
  isDefault: boolean;
  createdAt: Date;
}

export interface Subcategory {
  id: string;
  categoryId: string;
  name: string;
  icon: string;
  sortOrder: number;
  createdAt: Date;
}

// ==================== Reactions ====================
export type ReactionType = 'love' | 'star' | 'fire' | 'clap' | 'laugh';

// ==================== Task ====================
export type TaskStatus = 'pending' | 'in_progress' | 'completed';
export type TaskPriority = 'none' | 'low' | 'medium' | 'high' | 'urgent';

export interface Task {
  id: string;
  coupleId: string;
  categoryId: string;
  subcategoryId?: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: Date;
  dueTime?: string; // "HH:mm" format
  createdBy: string;
  assignedTo?: string; // null = "qualquer um"
  completedBy?: string;
  completedAt?: Date;
  completionNote?: string;
  completionPhotoUrl?: string;
  reminderMinutesBefore?: number; // 0 = at due time, 15, 30, 60, 1440 = 1 day
  sortOrder: number;
  isRecurring: boolean;
  recurrenceRule?: RecurrenceRule;
  reactions?: { type: ReactionType; userId: string; timestamp: number }[];
  subtasks: Subtask[];
  createdAt: Date;
  updatedAt: Date;
}

export type SubtaskType = 'mental' | 'physical';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  sortOrder: number;
  subtaskType?: SubtaskType;
  assignedTo?: string; // userId
  completedBy?: string; // userId who completed this subtask
  completedAt?: Date;
  description?: string;
  completionNote?: string;
}

// ==================== Recurrence ====================
export type RecurrenceFrequency = 'daily' | 'weekly' | 'monthly' | 'yearly';
export type RecurrenceEndType = 'never' | 'on_date' | 'after_count';

export interface RecurrenceRule {
  frequency: RecurrenceFrequency;
  interval: number; // every N periods (1–365)
  daysOfWeek?: number[]; // 0=Sun, 1=Mon, ..., 6=Sat
  dayOfMonth?: number;
  endType: RecurrenceEndType;
  endDate?: Date;
  endCount?: number;
}

// ==================== Filters ====================
export type AssigneeFilter = 'all' | 'mine' | 'partner' | 'unassigned';
export type TaskSortBy = 'dueDate' | 'priority' | 'createdAt' | 'sortOrder' | 'title';

export interface TaskFilters {
  categoryId?: string;
  subcategoryId?: string;
  assignee: AssigneeFilter;
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  sortBy: TaskSortBy;
  sortDesc: boolean;
}

// ==================== Calendar Event ====================
export interface CalendarEvent {
  id: string;
  coupleId: string;
  title: string;
  date: Date;
  endDate?: Date;
  time?: string; // "HH:mm"
  endTime?: string; // "HH:mm"
  description?: string;
  assignedTo?: string;
  color: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

// ==================== Shopping List ====================
export type ShoppingCategory =
  | 'produce'
  | 'dairy'
  | 'meat'
  | 'bakery'
  | 'frozen'
  | 'pantry'
  | 'beverages'
  | 'household'
  | 'personal'
  | 'other';

export interface ShoppingItem {
  id: string;
  coupleId: string;
  name: string;
  quantity?: number;
  unit?: string;
  category: ShoppingCategory;
  checked: boolean;
  checkedBy?: string;
  addedBy: string;
  createdAt: Date;
  updatedAt: Date;
}

// ==================== Shared Notes ====================
export type NoteCategory =
  | 'general'
  | 'passwords'
  | 'contacts'
  | 'insurance'
  | 'medical'
  | 'financial'
  | 'household'
  | 'travel'
  | 'other';

export interface SharedNote {
  id: string;
  coupleId: string;
  title: string;
  content: string;
  category: NoteCategory;
  pinned: boolean;
  createdBy: string;
  updatedBy: string;
  createdAt: Date;
  updatedAt: Date;
}

// ==================== Defaults ====================
export interface DefaultCategory {
  name: string;
  nameEn: string;
  icon: string;
  color: string;
  subcategories: { name: string; nameEn: string; icon: string }[];
}
