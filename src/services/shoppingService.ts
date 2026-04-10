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
  writeBatch,
  serverTimestamp,
  type DocumentData,
} from 'firebase/firestore';
import { db } from './firebase';
import { encryptField, decryptField } from './cryptoService';
import type { ShoppingItem } from '@/src/types';

function docToItem(id: string, data: DocumentData): ShoppingItem {
  const coupleId = data.coupleId ?? '';
  return {
    id,
    coupleId,
    name: decryptField(data.name, coupleId) ?? '',
    quantity: data.quantity,
    unit: data.unit,
    category: data.category ?? 'other',
    checked: data.checked ?? false,
    checkedBy: data.checkedBy,
    addedBy: data.addedBy ?? '',
    createdAt: data.createdAt?.toDate() ?? new Date(),
    updatedAt: data.updatedAt?.toDate() ?? new Date(),
  };
}

function itemsRef(coupleId: string) {
  return collection(db, 'couples', coupleId, 'shoppingItems');
}

export async function fetchShoppingItems(coupleId: string): Promise<ShoppingItem[]> {
  const q = query(itemsRef(coupleId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => docToItem(d.id, d.data()));
}

export function subscribeShoppingItems(
  coupleId: string,
  onData: (items: ShoppingItem[]) => void,
  onError: (error: Error) => void,
) {
  const q = query(itemsRef(coupleId), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => docToItem(d.id, d.data()));
      onData(items);
    },
    onError,
  );
}

export async function createShoppingItem(
  coupleId: string,
  item: Omit<ShoppingItem, 'id' | 'createdAt' | 'updatedAt'>,
) {
  if (!coupleId || !item.name?.trim()) {
    throw new Error('coupleId and name are required');
  }
  if (item.name.length > 200) {
    throw new Error('Name must not exceed 200 characters');
  }
  // Encrypt the name before writing
  const encrypted = { ...item, name: encryptField(item.name, coupleId) ?? item.name };
  const cleaned = Object.fromEntries(Object.entries(encrypted).filter(([, v]) => v !== undefined));
  const ref = await addDoc(itemsRef(coupleId), {
    ...cleaned,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function toggleItemCheck(
  coupleId: string,
  itemId: string,
  checked: boolean,
  userId: string,
) {
  const docRef = doc(db, 'couples', coupleId, 'shoppingItems', itemId);
  await updateDoc(docRef, {
    checked,
    checkedBy: checked ? userId : null,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteShoppingItem(coupleId: string, itemId: string) {
  await deleteDoc(doc(db, 'couples', coupleId, 'shoppingItems', itemId));
}

export async function clearCompleted(coupleId: string, items: ShoppingItem[]) {
  const batch = writeBatch(db);
  items
    .filter((i) => i.checked)
    .forEach((i) => {
      batch.delete(doc(db, 'couples', coupleId, 'shoppingItems', i.id));
    });
  await batch.commit();
}
