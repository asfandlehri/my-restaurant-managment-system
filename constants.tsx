
import { Category, Unit, InventoryItem, MenuItem, UserRole, User } from './types';

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  category: string;
}

export const INITIAL_SUPPLIERS: Supplier[] = [
  { id: 'sup1', name: 'Fresh Farms Ltd', contact: '+123456789', email: 'sales@freshfarms.com', category: 'Vegetables' },
  { id: 'sup2', name: 'Prime Meats Co', contact: '+123456780', email: 'orders@primemeats.com', category: 'Meat' },
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'item1', name: 'Basmati Rice', category: Category.DRY_GOODS, unit: Unit.KG, purchasePrice: 350, minStockLevel: 50, currentStock: 120, supplierId: 'sup1' },
  { id: 'item2', name: 'Chicken Breast', category: Category.MEAT, unit: Unit.KG, purchasePrice: 650, minStockLevel: 20, currentStock: 15, supplierId: 'sup2' },
  { id: 'item3', name: 'Cooking Oil', category: Category.OIL, unit: Unit.L, purchasePrice: 550, minStockLevel: 10, currentStock: 45, supplierId: 'sup1' },
  { id: 'item4', name: 'Tomatoes', category: Category.VEGETABLES, unit: Unit.KG, purchasePrice: 150, minStockLevel: 15, currentStock: 8, supplierId: 'sup1' },
  { id: 'item5', name: 'Beef Boneless', category: Category.MEAT, unit: Unit.KG, purchasePrice: 1100, minStockLevel: 20, currentStock: 30, supplierId: 'sup2' },
  { id: 'item6', name: 'Trotters (Paya)', category: Category.MEAT, unit: Unit.PCS, purchasePrice: 400, minStockLevel: 10, currentStock: 12, supplierId: 'sup2' },
  { id: 'item7', name: 'Yogurt/Cream', category: Category.DRY_GOODS, unit: Unit.KG, purchasePrice: 220, minStockLevel: 5, currentStock: 10, supplierId: 'sup1' },
];

export const INITIAL_MENU: MenuItem[] = [
  {
    id: 'm1',
    name: 'Chicken Biryani',
    price: 450,
    ingredients: [
      { itemId: 'item1', quantity: 0.25 },
      { itemId: 'item2', quantity: 0.3 },
      { itemId: 'item3', quantity: 0.05 },
    ]
  },
  {
    id: 'm2',
    name: 'Paya (Special)',
    price: 850,
    ingredients: [
      { itemId: 'item6', quantity: 1 },
      { itemId: 'item3', quantity: 0.1 },
    ]
  },
  {
    id: 'm3',
    name: 'Beef Qorma',
    price: 750,
    ingredients: [
      { itemId: 'item5', quantity: 0.25 },
      { itemId: 'item7', quantity: 0.1 },
      { itemId: 'item3', quantity: 0.05 },
    ]
  },
  {
    id: 'm4',
    name: 'Chicken White Karahi',
    price: 1200,
    ingredients: [
      { itemId: 'item2', quantity: 0.5 },
      { itemId: 'item7', quantity: 0.2 },
      { itemId: 'item3', quantity: 0.1 },
    ]
  },
  {
    id: 'm5',
    name: 'Beef Pulao',
    price: 550,
    ingredients: [
      { itemId: 'item1', quantity: 0.3 },
      { itemId: 'item5', quantity: 0.2 },
      { itemId: 'item3', quantity: 0.05 },
    ]
  }
];

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Admin User',
  role: UserRole.ADMIN
};
