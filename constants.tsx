
import { Category, Unit, InventoryItem, Supplier, MenuItem, UserRole, User } from './types';

export const INITIAL_SUPPLIERS: Supplier[] = [
  { id: 'sup1', name: 'Fresh Farms Ltd', contact: '+123456789', email: 'sales@freshfarms.com', category: 'Vegetables' },
  { id: 'sup2', name: 'Prime Meats Co', contact: '+123456780', email: 'orders@primemeats.com', category: 'Meat' },
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'item1', name: 'Basmati Rice', category: Category.DRY_GOODS, unit: Unit.KG, purchasePrice: 2.5, minStockLevel: 50, currentStock: 120, supplierId: 'sup1' },
  { id: 'item2', name: 'Chicken Breast', category: Category.MEAT, unit: Unit.KG, purchasePrice: 6.0, minStockLevel: 20, currentStock: 15, supplierId: 'sup2', expiryDate: '2023-12-30' },
  { id: 'item3', name: 'Cooking Oil', category: Category.OIL, unit: Unit.L, purchasePrice: 1.8, minStockLevel: 10, currentStock: 45, supplierId: 'sup1' },
  { id: 'item4', name: 'Tomatoes', category: Category.VEGETABLES, unit: Unit.KG, purchasePrice: 1.2, minStockLevel: 15, currentStock: 8, supplierId: 'sup1', expiryDate: '2023-10-25' },
];

export const INITIAL_MENU: MenuItem[] = [
  {
    id: 'm1',
    name: 'Chicken Biryani',
    price: 12.99,
    ingredients: [
      { itemId: 'item1', quantity: 0.2 }, // 200g
      { itemId: 'item2', quantity: 0.25 }, // 250g
      { itemId: 'item3', quantity: 0.03 }, // 30ml
    ]
  }
];

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Alex Johnson',
  role: UserRole.ADMIN
};
