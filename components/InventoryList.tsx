
import React, { useState } from 'react';
import { InventoryItem, Category, Unit, UserRole } from '../types';

interface InventoryListProps {
  items: InventoryItem[];
  userRole: UserRole;
  onUpdateStock: (id: string, delta: number, reason: string) => void;
  onAddItem: (item: Partial<InventoryItem>) => void;
}

const InventoryList: React.FC<InventoryListProps> = ({ items, userRole, onUpdateStock, onAddItem }) => {
  const isStaff = userRole === UserRole.STAFF;
  const isManager = userRole === UserRole.MANAGER || userRole === UserRole.ADMIN;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [showModal, setShowModal] = useState(false);
  const [newItem, setNewItem] = useState<Partial<InventoryItem>>({
    name: '',
    category: Category.VEGETABLES,
    unit: Unit.KG,
    purchasePrice: 0,
    minStockLevel: 0,
    currentStock: 0,
    supplierId: 'sup1'
  });

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddItem(newItem);
    setShowModal(false);
    setNewItem({ name: '', category: Category.VEGETABLES, unit: Unit.KG, purchasePrice: 0, minStockLevel: 0, currentStock: 0, supplierId: 'sup1' });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-800 tracking-tight">Current Stock</h2>
          <p className="text-sm text-slate-400">Manage and track your warehouse materials</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input 
              type="text" 
              placeholder="Search items..." 
              className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {isManager && (
            <button 
              onClick={() => setShowModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 shadow-lg shadow-blue-500/30"
            >
              <i className="fas fa-plus"></i>
              <span>Register Item</span>
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 uppercase text-[10px] font-black tracking-widest">
              <th className="px-6 py-4">Item Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Available Qty</th>
              {!isStaff && <th className="px-6 py-4">Cost/Unit</th>}
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Inventory Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredItems.map(item => (
              <tr key={item.id} className="hover:bg-blue-50/30 transition-colors group">
                <td className="px-6 py-4">
                  <span className="font-bold text-slate-900 block">{item.name}</span>
                  <span className="text-[10px] text-slate-400 font-mono">ID: {item.id.slice(0, 8)}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-[10px] font-black uppercase text-slate-600">
                    {item.category}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono font-bold text-slate-700">
                  {item.currentStock} <span className="text-slate-400 font-normal">{item.unit}</span>
                  <div className="w-20 h-1 bg-slate-100 rounded-full mt-2 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${item.currentStock <= item.minStockLevel ? 'bg-red-500' : 'bg-blue-500'}`}
                      style={{ width: `${Math.min((item.currentStock / (item.minStockLevel * 2)) * 100, 100)}%` }}
                    ></div>
                  </div>
                </td>
                {!isStaff && (
                  <td className="px-6 py-4 text-slate-600 font-bold">
                    ${item.purchasePrice.toFixed(2)}
                  </td>
                )}
                <td className="px-6 py-4">
                  {item.currentStock <= item.minStockLevel ? (
                    <div className="inline-flex items-center px-2 py-1 bg-red-100 text-red-700 rounded-lg text-[10px] font-black uppercase">
                      <i className="fas fa-arrow-down mr-1 animate-bounce"></i> REORDER
                    </div>
                  ) : (
                    <div className="inline-flex items-center px-2 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-[10px] font-black uppercase">
                      <i className="fas fa-check mr-1"></i> OPTIMAL
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end items-center space-x-1">
                    {isManager && (
                      <button 
                        onClick={() => onUpdateStock(item.id, 10, 'Purchase')}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all" title="Add Stock">
                        <i className="fas fa-plus-square text-lg"></i>
                      </button>
                    )}
                    <button 
                      onClick={() => onUpdateStock(item.id, -1, 'Wastage')}
                      className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-all" title="Record Waste">
                      <i className="fas fa-minus-square text-lg"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200">
            <div className="p-8 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black">Register Material</h3>
                <p className="text-slate-400 text-sm">Add a new item to the branch catalog</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Display Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="e.g. Premium Saffron"
                  className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                  value={newItem.name}
                  onChange={e => setNewItem({...newItem, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Category</label>
                  <select 
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl appearance-none"
                    value={newItem.category}
                    onChange={e => setNewItem({...newItem, category: e.target.value as Category})}
                  >
                    {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Unit</label>
                  <select 
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl appearance-none"
                    value={newItem.unit}
                    onChange={e => setNewItem({...newItem, unit: e.target.value as Unit})}
                  >
                    {Object.values(Unit).map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Purchase Price ($)</label>
                  <input 
                    type="number" step="0.01" 
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl"
                    value={newItem.purchasePrice}
                    onChange={e => setNewItem({...newItem, purchasePrice: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Min. Threshold</label>
                  <input 
                    type="number"
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl"
                    value={newItem.minStockLevel}
                    onChange={e => setNewItem({...newItem, minStockLevel: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl mt-4 transition-all shadow-xl shadow-blue-500/30 uppercase tracking-widest"
              >
                Complete Registration
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryList;
