
import React, { useState, useCallback } from 'react';
import { InventoryItem, MenuItem, Transaction, User, UserRole, Category } from './types';
import { INITIAL_INVENTORY, INITIAL_MENU } from './constants';
import Dashboard from './components/Dashboard';
import InventoryList from './components/InventoryList';
import RecipeManager from './components/RecipeManager';
import Login from './components/Login';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [menu] = useState<MenuItem[]>(INITIAL_MENU);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'recipes' | 'reports'>('dashboard');

  const handleUpdateStock = useCallback((itemId: string, delta: number, reason: string) => {
    setInventory(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, currentStock: Math.max(0, item.currentStock + delta) };
      }
      return item;
    }));

    const newTransaction: Transaction = {
      id: `t-${Date.now()}`,
      itemId,
      quantity: Math.abs(delta),
      type: delta > 0 ? 'IN' : 'OUT',
      reason: reason as any,
      date: new Date().toISOString().split('T')[0],
    };

    setTransactions(prev => [newTransaction, ...prev]);
  }, []);

  const handleAddItem = (partialItem: Partial<InventoryItem>) => {
    const newItem: InventoryItem = {
      id: `item-${Date.now()}`,
      name: partialItem.name || 'New Item',
      category: partialItem.category || Category.DRY_GOODS,
      unit: partialItem.unit || 'kg' as any,
      purchasePrice: partialItem.purchasePrice || 0,
      minStockLevel: partialItem.minStockLevel || 10,
      currentStock: partialItem.currentStock || 0,
      supplierId: partialItem.supplierId || 'sup1',
      ...partialItem
    };
    setInventory(prev => [...prev, newItem]);
  };

  const handleSale = (menuItem: MenuItem) => {
    menuItem.ingredients.forEach(ingredient => {
      handleUpdateStock(ingredient.itemId, -ingredient.quantity, 'Sale');
    });
    alert(`Order Processed: ${menuItem.name}`);
  };

  if (!currentUser) {
    return <Login onLogin={setCurrentUser} />;
  }

  const isStaff = currentUser.role === UserRole.STAFF;
  const isAdmin = currentUser.role === UserRole.ADMIN;
  const isManager = currentUser.role === UserRole.MANAGER || isAdmin;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col h-screen sticky top-0">
        <div className="p-6">
          <h1 className="text-white text-2xl font-black tracking-tighter flex items-center">
            <i className="fas fa-utensils mr-3 text-blue-500"></i>
            RESTOSTOCK
          </h1>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'hover:bg-slate-800'}`}
          >
            <i className="fas fa-chart-line"></i>
            <span className="font-medium">Dashboard</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'inventory' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'hover:bg-slate-800'}`}
          >
            <i className="fas fa-boxes"></i>
            <span className="font-medium">Inventory</span>
          </button>

          {!isStaff && (
            <button 
              onClick={() => setActiveTab('recipes')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'recipes' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'hover:bg-slate-800'}`}
            >
              <i className="fas fa-book-open"></i>
              <span className="font-medium">Recipes & Sales</span>
            </button>
          )}

          {isAdmin && (
            <button 
              onClick={() => setActiveTab('reports')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'reports' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'hover:bg-slate-800'}`}
            >
              <i className="fas fa-file-invoice-dollar"></i>
              <span className="font-medium">Admin Reports</span>
            </button>
          )}
        </nav>

        <div className="p-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${isAdmin ? 'bg-indigo-600' : isManager ? 'bg-blue-600' : 'bg-slate-600'}`}>
              {currentUser.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white leading-none truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-500 mt-1 uppercase font-black tracking-widest">{currentUser.role}</p>
            </div>
          </div>
          <button 
            onClick={() => setCurrentUser(null)}
            className="w-full text-xs text-slate-500 hover:text-white flex items-center justify-center space-x-2 p-2 rounded hover:bg-slate-800 transition-colors border border-slate-800"
          >
            <i className="fas fa-sign-out-alt"></i>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto min-h-screen p-4 md:p-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900 capitalize tracking-tight">{activeTab}</h2>
            <p className="text-slate-500 font-medium">Session Active: <span className="text-blue-600">{currentUser.role} Control</span></p>
          </div>
          <div className="flex items-center space-x-4 bg-white p-2 px-4 rounded-xl shadow-sm border border-slate-100">
            <span className="text-sm font-bold text-slate-600">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </span>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {activeTab === 'dashboard' && <Dashboard inventory={inventory} transactions={transactions} userRole={currentUser.role} />}
          {activeTab === 'inventory' && (
            <InventoryList 
              items={inventory} 
              userRole={currentUser.role}
              onUpdateStock={handleUpdateStock} 
              onAddItem={handleAddItem}
            />
          )}
          {activeTab === 'recipes' && !isStaff && (
            <RecipeManager 
              menu={menu} 
              inventory={inventory} 
              onSale={handleSale}
            />
          )}
          {activeTab === 'reports' && isAdmin && (
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
              <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-500">
                <i className="fas fa-shield-alt fa-3x"></i>
              </div>
              <h3 className="text-xl font-bold text-slate-800">Admin Control Panel</h3>
              <p className="text-slate-500 mt-2 max-w-sm mx-auto">
                Full branch analytics and sensitive cost distribution reports are restricted to your level.
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-left">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">User Management</p>
                  <p className="text-slate-700 font-bold underline cursor-pointer hover:text-blue-600 transition-colors">Manage Staff Access →</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-left">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Audit Logs</p>
                  <p className="text-slate-700 font-bold underline cursor-pointer hover:text-blue-600 transition-colors">View System Activity →</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
