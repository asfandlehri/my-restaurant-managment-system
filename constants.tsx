
import { Category, Unit, InventoryItem, MenuItem, UserRole, User } from './types';

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  category: string;
}

export interface EnhancedMenuItem extends MenuItem {
  image: string;
  description: string;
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

export const INITIAL_MENU: EnhancedMenuItem[] = [
  {
    id: 'm1',
    name: 'Chicken Biryani',
    price: 450,
    description: 'Aromatic basmati rice cooked with tender chicken and spices.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?q=80&w=600&auto=format&fit=crop',
    ingredients: [
      { itemId: 'item1', quantity: 0.25 },
      { itemId: 'item2', quantity: 0.3 },
      { itemId: 'item3', quantity: 0.05 },
    ]
  },
  {
    id: 'm2',
    name: 'Beef Paya (Trotters)',
    price: 850,
    description: 'Slow-cooked trotters in a rich, spicy broth.',
    image: 'https://images.unsplash.com/photo-1626776876729-babd0fe14976?q=80&w=600&auto=format&fit=crop',
    ingredients: [
      { itemId: 'item6', quantity: 1 },
      { itemId: 'item3', quantity: 0.1 },
    ]
  },
  {
    id: 'm3',
    name: 'Beef Qorma',
    price: 750,
    description: 'Tender beef morsels in a velvety yogurt-based gravy.',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=600&auto=format&fit=crop',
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
    description: 'Creamy and mild chicken cooked in a traditional wok.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=600&auto=format&fit=crop',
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
    description: 'Flavorful rice dish with succulent beef chunks and stock.',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600&auto=format&fit=crop',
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
