
import React, { useState, useCallback, useEffect } from 'react';
import { InventoryItem, MenuItem, Transaction, User, UserRole, Sale } from './types';
import { INITIAL_INVENTORY, INITIAL_MENU } from './constants';
import Dashboard from './components/Dashboard';
import InventoryList from './components/InventoryList';
import RecipeManager from './components/RecipeManager';
import BillingSystem from './components/BillingSystem';
import Login from './components/Login';
import { supabase } from './supabase';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [menu] = useState<MenuItem[]>(INITIAL_MENU);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'billing' | 'recipes'>('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [isMissingTables, setIsMissingTables] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    setDbError(null);
    setIsMissingTables(false);
    
    try {
      const { data: invData, error: invError } = await supabase
        .from('inventory')
        .select('*')
        .order('name', { ascending: true });
      
      if (invError) {
        if (invError.code === '42P01' || invError.code === 'PGRST205') {
          setIsMissingTables(true);
        }
        throw invError;
      }
      setInventory(invData || []);

      const { data: transData, error: transError } = await supabase
        .from('transactions')
        .select('*')
        .order('date', { ascending: false })
        .limit(50);

      if (!transError) setTransactions(transData || []);
    } catch (err: any) {
      if (!isMissingTables) setInventory(INITIAL_INVENTORY);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) fetchData();
  }, [currentUser]);

  const handleUpdateStock = useCallback(async (itemId: string, delta: number, reason: string) => {
    const item = inventory.find(i => i.id === itemId);
    if (!item) return;

    const newStock = Math.max(0, item.currentStock + delta);

    const { error: invError } = await supabase
      .from('inventory')
      .update({ currentStock: newStock })
      .eq('id', itemId);

    if (invError) {
      alert("Error updating stock: " + invError.message);
      return;
    }

    const newTransaction = {
      itemId,
      quantity: Math.abs(delta),
      type: delta > 0 ? 'IN' : 'OUT',
      reason: reason,
      date: new Date().toISOString(),
    };

    await supabase.from('transactions').insert([newTransaction]);
    fetchData();
  }, [inventory]);

  const handleAddItem = async (partialItem: Partial<InventoryItem>) => {
    const { error } = await supabase
      .from('inventory')
      .insert([{
        name: partialItem.name,
        category: partialItem.category,
        unit: partialItem.unit,
        purchasePrice: partialItem.purchasePrice,
        minStockLevel: partialItem.minStockLevel,
        currentStock: partialItem.currentStock,
        supplierId: partialItem.supplierId || 'sup1'
      }]);

    if (error) {
      alert("Error adding item to database: " + error.message);
    } else {
      fetchData();
    }
  };

  const handleCompleteSale = async (sale: Sale) => {
    for (const saleItem of sale.items) {
      const menuItem = menu.find(m => m.id === saleItem.menuItemId);
      if (menuItem) {
        for (const ingredient of menuItem.ingredients) {
          const totalQty = ingredient.quantity * saleItem.quantity;
          await handleUpdateStock(ingredient.itemId, -totalQty, 'Sale');
        }
      }
    }
    fetchData();
  };

  if (!currentUser) return <Login onLogin={setCurrentUser} />;

  const sqlSetup = `-- RUN THIS IN YOUR SUPABASE SQL EDITOR
CREATE TABLE inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  unit TEXT NOT NULL,
  "purchasePrice" NUMERIC DEFAULT 0,
  "minStockLevel" NUMERIC DEFAULT 0,
  "currentStock" NUMERIC DEFAULT 0,
  "expiryDate" DATE,
  "supplierId" TEXT
);

CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "itemId" UUID REFERENCES inventory(id),
  quantity NUMERIC NOT NULL,
  type TEXT NOT NULL,
  reason TEXT NOT NULL,
  date TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE inventory DISABLE ROW LEVEL SECURITY;
ALTER TABLE transactions DISABLE ROW LEVEL SECURITY;

INSERT INTO inventory (name, category, unit, "purchasePrice", "minStockLevel", "currentStock")
VALUES 
('Basmati Rice', 'Dry Goods', 'kg', 350, 50, 120),
('Chicken Breast', 'Meat & Poultry', 'kg', 650, 20, 15),
('Cooking Oil', 'Cooking Oil', 'liters', 550, 10, 45),
('Tomatoes', 'Vegetables', 'kg', 150, 15, 8);`;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col h-screen sticky top-0 border-r border-slate-800">
        <div className="p-6 text-center border-b border-slate-800/50">
          <h1 className="text-white text-2xl font-black tracking-tighter flex items-center justify-center">
            <i className="fas fa-utensils mr-3 text-blue-500"></i>
            RESTOSTOCK
          </h1>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'hover:bg-slate-800'}`}>
            <i className="fas fa-chart-line"></i>
            <span className="font-medium">Dashboard</span>
          </button>
          <button onClick={() => setActiveTab('billing')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'billing' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30' : 'hover:bg-slate-800'}`}>
            <i className="fas fa-cash-register"></i>
            <span className="font-medium">Billing & POS</span>
          </button>
          <button onClick={() => setActiveTab('inventory')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'inventory' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'hover:bg-slate-800'}`}>
            <i className="fas fa-boxes"></i>
            <span className="font-medium">Inventory</span>
          </button>
          <button onClick={() => setActiveTab('recipes')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'recipes' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'hover:bg-slate-800'}`}>
            <i className="fas fa-book-open"></i>
            <span className="font-medium">Recipes</span>
          </button>
        </nav>

        <div className="p-6 border-t border-slate-800">
          <div className="mb-4 px-2">
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-500 mb-1">Active Profile</p>
            <p className="text-sm font-bold text-white truncate">{currentUser.name}</p>
          </div>
          <button onClick={() => setCurrentUser(null)} className="w-full text-xs text-slate-400 hover:text-white flex items-center justify-center space-x-2 p-3 rounded-xl bg-slate-800/50 hover:bg-red-900/30 transition-all border border-slate-800 hover:border-red-900/50">
            <i className="fas fa-sign-out-alt"></i>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto min-h-screen p-4 md:p-8">
        {isMissingTables ? (
          <div className="max-w-3xl mx-auto mt-10 p-8 bg-white rounded-3xl shadow-xl border border-red-100">
             <div className="flex items-center space-x-3 mb-4 text-red-600">
                <i className="fas fa-database fa-2x"></i>
                <h2 className="text-2xl font-black">Database Setup Required</h2>
             </div>
             <p className="text-slate-500 mb-6">Please run this SQL script in your Supabase dashboard to create the necessary tables.</p>
             <pre className="bg-slate-900 text-blue-400 p-4 rounded-xl text-xs mb-6 overflow-x-auto font-mono">{sqlSetup}</pre>
             <button onClick={fetchData} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20">
               Check Tables Again
             </button>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <Dashboard inventory={inventory} transactions={transactions} userRole={currentUser.role} />}
            {activeTab === 'inventory' && <InventoryList items={inventory} userRole={currentUser.role} onUpdateStock={handleUpdateStock} onAddItem={handleAddItem} />}
            {activeTab === 'billing' && <BillingSystem menu={menu} inventory={inventory} onCompleteSale={handleCompleteSale} />}
            {activeTab === 'recipes' && <RecipeManager menu={menu} inventory={inventory} onSale={() => setActiveTab('billing')} />}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
