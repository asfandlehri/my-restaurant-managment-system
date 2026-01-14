
export enum Category {
  VEGETABLES = 'Vegetables',
  MEAT = 'Meat & Poultry',
  SPICES = 'Spices',
  OIL = 'Cooking Oil',
  DRY_GOODS = 'Dry Goods',
  BEVERAGES = 'Beverages',
  PACKAGING = 'Packaging'
}

export enum Unit {
  KG = 'kg',
  G = 'grams',
  L = 'liters',
  ML = 'ml',
  PCS = 'pieces'
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  category: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: Category;
  unit: Unit;
  purchasePrice: number;
  minStockLevel: number;
  currentStock: number;
  expiryDate?: string;
  supplierId: string;
}

export interface RecipeIngredient {
  itemId: string;
  quantity: number;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  ingredients: RecipeIngredient[];
}

export interface Transaction {
  id: string;
  itemId: string;
  quantity: number;
  type: 'IN' | 'OUT';
  reason: 'Purchase' | 'Sale' | 'Wastage' | 'Spoilage' | 'Staff Meal';
  date: string;
  cost?: number;
}

export enum UserRole {
  ADMIN = 'Admin',
  MANAGER = 'Manager',
  STAFF = 'Staff'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
}
