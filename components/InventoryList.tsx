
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
          <h2 className="text-xl font-black text-slate-800 tracking-tight">Material Stock</h2>
          <p className="text-sm text-slate-400">Inventory valuation in PKR</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input 
              type="text" 
              placeholder="Search..." 
              className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {isManager && (
            <button 
              onClick={() => setShowModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 shadow-lg"
            >
              <i className="fas fa-plus"></i>
              <span>Add Material</span>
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
              <th className="px-6 py-4">Stock</th>
              {!isStaff && <th className="px-6 py-4">Price (PKR)</th>}
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredItems.map(item => (
              <tr key={item.id} className="hover:bg-blue-50/30 transition-colors group">
                <td className="px-6 py-4">
                  <span className="font-bold text-slate-900 block">{item.name}</span>
                </td>
                <td className="px-6 py-4 text-[10px] font-black uppercase text-slate-600">
                  {item.category}
                </td>
                <td className="px-6 py-4 font-mono font-bold text-slate-700">
                  {item.currentStock} {item.unit}
                </td>
                {!isStaff && (
                  <td className="px-6 py-4 text-slate-600 font-bold">
                    Rs. {item.purchasePrice}
                  </td>
                )}
                <td className="px-6 py-4">
                  {item.currentStock <= item.minStockLevel ? (
                    <span className="px-2 py-1 bg-red-100 text-red-700 rounded-lg text-[10px] font-black uppercase animate-pulse">Low Stock</span>
                  ) : (
                    <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-[10px] font-black uppercase">Good</span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end space-x-1">
                    <button onClick={() => onUpdateStock(item.id, 5, 'Purchase')} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg"><i className="fas fa-plus"></i></button>
                    <button onClick={() => onUpdateStock(item.id, -1, 'Wastage')} className="p-2 text-red-500 hover:bg-red-100 rounded-lg"><i className="fas fa-trash"></i></button>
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
                <h3 className="text-2xl font-black">Register Item</h3>
              </div>
              <button onClick={() => setShowModal(false)} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Name</label>
                <input required type="text" className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Purchase Price (PKR)</label>
                  <input type="number" className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl" value={newItem.purchasePrice} onChange={e => setNewItem({...newItem, purchasePrice: parseFloat(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Min. Stock</label>
                  <input type="number" className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl" value={newItem.minStockLevel} onChange={e => setNewItem({...newItem, minStockLevel: parseFloat(e.target.value)})} />
                </div>
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl transition-all">Add to Inventory</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryList;
