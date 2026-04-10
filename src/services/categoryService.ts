import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  type DocumentData,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Category, Subcategory } from '@/src/types';

/** Converts a Firestore document to a typed Category object with safe defaults. */
function docToCategory(id: string, data: DocumentData): Category {
  return {
    id,
    coupleId: data.coupleId ?? '',
    name: data.name ?? '',
    icon: data.icon ?? '',
    color: data.color ?? '',
    sortOrder: data.sortOrder ?? 0,
    isDefault: data.isDefault ?? false,
    createdAt: data.createdAt?.toDate() ?? new Date(),
  };
}

/** Returns the Firestore collection reference for a couple's categories. */
function categoriesRef(coupleId: string) {
  return collection(db, 'couples', coupleId, 'categories');
}

/** Fetches all categories for a couple, ordered by sortOrder ascending. */
export async function fetchCategories(coupleId: string): Promise<Category[]> {
  const q = query(categoriesRef(coupleId), orderBy('sortOrder', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => docToCategory(d.id, d.data()));
}

/** Subscribes to real-time category updates. Returns an unsubscribe function. */
export function subscribeCategories(
  coupleId: string,
  onData: (categories: Category[]) => void,
  onError: (error: Error) => void,
) {
  const q = query(categoriesRef(coupleId), orderBy('sortOrder', 'asc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const categories = snapshot.docs.map((d) => docToCategory(d.id, d.data()));
      onData(categories);
    },
    onError,
  );
}

/** Creates a new category in Firestore. Returns the new document ID. */
export async function createCategory(
  coupleId: string,
  category: Omit<Category, 'id' | 'createdAt'>,
) {
  const ref = await addDoc(categoriesRef(coupleId), {
    ...category,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/** Updates an existing category's fields in Firestore. */
export async function updateCategory(
  coupleId: string,
  categoryId: string,
  updates: Partial<Category>,
) {
  const docRef = doc(db, 'couples', coupleId, 'categories', categoryId);
  const cleaned = Object.fromEntries(Object.entries(updates).filter(([, v]) => v !== undefined));
  const payload: Record<string, unknown> = { ...cleaned, updatedAt: serverTimestamp() };
  delete payload.id;
  await updateDoc(docRef, payload);
}

/** Permanently deletes a category from Firestore. */
export async function deleteCategory(coupleId: string, categoryId: string) {
  await deleteDoc(doc(db, 'couples', coupleId, 'categories', categoryId));
}

interface DefaultCategoryDef {
  /** i18n key for the category name (e.g. 'categories.home') */
  nameKey: string;
  icon: string;
  color: string;
}

/**
 * Default categories seeded for new couples.
 * Names use i18n keys resolved at creation time via the translate function.
 */
const DEFAULT_CATEGORIES: DefaultCategoryDef[] = [
  { nameKey: 'categories.home', icon: '🏠', color: '#C75639' },
  { nameKey: 'categories.kids', icon: '👶', color: '#3A7FA8' },
  { nameKey: 'categories.car', icon: '🚗', color: '#4CAF7A' },
  { nameKey: 'categories.finances', icon: '💰', color: '#F5A623' },
  { nameKey: 'categories.health', icon: '🏥', color: '#E91E63' },
  { nameKey: 'categories.leisure', icon: '🎉', color: '#9C27B0' },
];

/**
 * Seeds the 6 default categories for a newly created couple using a batch write for atomicity.
 * @param translate - i18n translate function to resolve category names in the user's language
 */
export async function seedDefaultCategories(coupleId: string, translate: (key: string) => string) {
  const ref = categoriesRef(coupleId);
  const batch = writeBatch(db);
  DEFAULT_CATEGORIES.forEach((cat, index) => {
    const docRef = doc(ref);
    batch.set(docRef, {
      name: translate(cat.nameKey),
      icon: cat.icon,
      color: cat.color,
      coupleId,
      sortOrder: index,
      isDefault: true,
      createdAt: serverTimestamp(),
    });
  });
  await batch.commit();
}

// ==================== Subcategories ====================

/** Converts a Firestore document to a typed Subcategory object with safe defaults. */
function docToSubcategory(id: string, data: DocumentData): Subcategory {
  return {
    id,
    categoryId: data.categoryId ?? '',
    name: data.name ?? '',
    icon: data.icon ?? '',
    sortOrder: data.sortOrder ?? 0,
    createdAt: data.createdAt?.toDate() ?? new Date(),
  };
}

/** Returns the Firestore collection reference for subcategories within a category. */
function subcategoriesRef(coupleId: string, categoryId: string) {
  return collection(db, 'couples', coupleId, 'categories', categoryId, 'subcategories');
}

/** Creates a new subcategory. Returns the new document ID. */
export async function createSubcategory(
  coupleId: string,
  categoryId: string,
  data: { name: string; icon?: string; sortOrder?: number },
): Promise<string> {
  const ref = await addDoc(subcategoriesRef(coupleId, categoryId), {
    categoryId,
    name: data.name,
    icon: data.icon ?? '',
    sortOrder: data.sortOrder ?? 0,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/** Updates an existing subcategory's fields in Firestore. */
export async function updateSubcategory(
  coupleId: string,
  categoryId: string,
  subcategoryId: string,
  data: Partial<{ name: string; icon: string; sortOrder: number }>,
): Promise<void> {
  const docRef = doc(
    db,
    'couples',
    coupleId,
    'categories',
    categoryId,
    'subcategories',
    subcategoryId,
  );
  await updateDoc(docRef, data);
}

/** Permanently deletes a subcategory from Firestore. */
export async function deleteSubcategory(
  coupleId: string,
  categoryId: string,
  subcategoryId: string,
): Promise<void> {
  const docRef = doc(
    db,
    'couples',
    coupleId,
    'categories',
    categoryId,
    'subcategories',
    subcategoryId,
  );
  await deleteDoc(docRef);
}

/** Subscribes to real-time subcategory updates. Returns an unsubscribe function. */
export function subscribeSubcategories(
  coupleId: string,
  categoryId: string,
  callback: (subs: Subcategory[]) => void,
): Unsubscribe {
  const q = query(subcategoriesRef(coupleId, categoryId), orderBy('sortOrder', 'asc'));
  return onSnapshot(q, (snapshot) => {
    const subs = snapshot.docs.map((d) => docToSubcategory(d.id, d.data()));
    callback(subs);
  });
}
