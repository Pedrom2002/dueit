export type ItemCondition = 'new' | 'good' | 'fair' | 'poor';

export type InventoryCategory =
  | 'kitchen'
  | 'bedroom'
  | 'bathroom'
  | 'living_room'
  | 'laundry'
  | 'garage'
  | 'garden'
  | 'storage'
  | 'office'
  | 'other';

export interface InventoryItem {
  id: string;
  coupleId: string;
  name: string;
  description?: string;
  category: InventoryCategory;
  location?: string;
  quantity: number;
  unit?: string;
  purchaseDate?: Date;
  purchasePrice?: number;
  currency?: string;
  warrantyExpiry?: Date;
  maintenanceSchedule?: string;
  lastMaintenanceDate?: Date;
  nextMaintenanceDate?: Date;
  expiryDate?: Date;
  condition: ItemCondition;
  notes?: string;
  tags?: string[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}
