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
  type DocumentData,
} from 'firebase/firestore';
import { db } from './firebase';
import { encryptField, decryptField } from './cryptoService';
import type { InventoryItem } from '@/src/types/inventory';

function docToItem(id: string, data: DocumentData): InventoryItem {
  const coupleId = data.coupleId ?? '';
  return {
    id,
    coupleId,
    name: decryptField(data.name, coupleId) ?? '',
    description: data.description
      ? (decryptField(data.description, coupleId) ?? undefined)
      : undefined,
    category: data.category ?? 'other',
    location: data.location,
    quantity: data.quantity ?? 1,
    unit: data.unit,
    purchaseDate: data.purchaseDate?.toDate(),
    purchasePrice: data.purchasePrice,
    currency: data.currency,
    warrantyExpiry: data.warrantyExpiry?.toDate(),
    maintenanceSchedule: data.maintenanceSchedule,
    lastMaintenanceDate: data.lastMaintenanceDate?.toDate(),
    nextMaintenanceDate: data.nextMaintenanceDate?.toDate(),
    expiryDate: data.expiryDate?.toDate(),
    condition: data.condition ?? 'good',
    notes: data.notes ? (decryptField(data.notes, coupleId) ?? undefined) : undefined,
    tags: data.tags ?? [],
    createdBy: data.createdBy ?? '',
    createdAt: data.createdAt?.toDate() ?? new Date(),
    updatedAt: data.updatedAt?.toDate() ?? new Date(),
  };
}

function itemsRef(coupleId: string) {
  return collection(db, 'couples', coupleId, 'inventoryItems');
}

export async function fetchInventoryItems(coupleId: string): Promise<InventoryItem[]> {
  const q = query(itemsRef(coupleId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => docToItem(d.id, d.data()));
}

export function subscribeInventoryItems(
  coupleId: string,
  onData: (items: InventoryItem[]) => void,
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

export async function createInventoryItem(
  coupleId: string,
  item: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>,
): Promise<string> {
  if (!coupleId || !item.name?.trim()) {
    throw new Error('coupleId and name are required');
  }
  if (item.name.length > 200) {
    throw new Error('Name must not exceed 200 characters');
  }

  const encrypted = {
    ...item,
    name: encryptField(item.name, coupleId) ?? item.name,
    description: item.description
      ? (encryptField(item.description, coupleId) ?? item.description)
      : undefined,
    notes: item.notes ? (encryptField(item.notes, coupleId) ?? item.notes) : undefined,
  };

  const cleaned = Object.fromEntries(Object.entries(encrypted).filter(([, v]) => v !== undefined));

  const ref = await addDoc(itemsRef(coupleId), {
    ...cleaned,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateInventoryItem(
  coupleId: string,
  itemId: string,
  updates: Partial<InventoryItem>,
): Promise<void> {
  const encrypted: Record<string, unknown> = { ...updates };
  if (updates.name) encrypted.name = encryptField(updates.name, coupleId) ?? updates.name;
  if (updates.description)
    encrypted.description = encryptField(updates.description, coupleId) ?? updates.description;
  if (updates.notes) encrypted.notes = encryptField(updates.notes, coupleId) ?? updates.notes;

  delete encrypted.id;
  delete encrypted.createdAt;
  delete encrypted.coupleId;
  delete encrypted.createdBy;

  await updateDoc(doc(db, 'couples', coupleId, 'inventoryItems', itemId), {
    ...encrypted,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteInventoryItem(coupleId: string, itemId: string): Promise<void> {
  await deleteDoc(doc(db, 'couples', coupleId, 'inventoryItems', itemId));
}
