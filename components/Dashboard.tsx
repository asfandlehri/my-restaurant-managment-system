
import React from 'react';
import { InventoryItem, Transaction, UserRole } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  inventory: InventoryItem[];
  transactions: Transaction[];
  userRole: UserRole;
}

const Dashboard: React.FC<DashboardProps> = ({ inventory, transactions, userRole }) => {
  const isStaff = userRole === UserRole.STAFF;
  
  const lowStockItems = inventory.filter(item => item.currentStock <= item.minStockLevel);
  const expiringSoon = inventory.filter(item => item.expiryDate && new Date(item.expiryDate) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));
  
  const totalValue = inventory.reduce((acc, item) => acc + (item.currentStock * item.purchasePrice), 0);
  const recentWastage = transactions
    .filter(t => t.reason === 'Wastage' || t.reason === 'Spoilage')
    .reduce((acc, t) => acc + (t.quantity * (inventory.find(i => i.id === t.itemId)?.purchasePrice || 0)), 0);

  const chartData = inventory.slice(0, 8).map(item => ({
    name: item.name,
    stock: item.currentStock,
    min: item.minStockLevel,
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
            <i className="fas fa-boxes fa-lg"></i>
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">{isStaff ? 'Items in Stock' : 'Inventory Value'}</p>
            <h3 className="text-2xl font-bold">{isStaff ? inventory.length : `$${totalValue.toFixed(2)}`}</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="bg-red-100 p-3 rounded-lg text-red-600">
            <i className="fas fa-exclamation-triangle fa-lg"></i>
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Critical Stock</p>
            <h3 className="text-2xl font-bold">{lowStockItems.length}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="bg-amber-100 p-3 rounded-lg text-amber-600">
            <i className="fas fa-calendar-times fa-lg"></i>
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Expiring Soon</p>
            <h3 className="text-2xl font-bold">{expiringSoon.length}</h3>
          </div>
        </div>

        {!isStaff && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
            <div className="bg-emerald-100 p-3 rounded-lg text-emerald-600">
              <i className="fas fa-trash-alt fa-lg"></i>
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Waste (Monthly)</p>
              <h3 className="text-2xl font-bold">${recentWastage.toFixed(2)}</h3>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h4 className="text-lg font-semibold mb-6 flex items-center">
            <i className="fas fa-chart-bar mr-2 text-blue-500"></i>
            Current Stock vs Minimum Threshold
          </h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="stock" radius={[4, 4, 0, 0]} barSize={30}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.stock <= entry.min ? '#ef4444' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <h4 className="text-lg font-semibold mb-6 flex items-center">
            <i className="fas fa-bell mr-2 text-red-500"></i>
            Priority Alerts
          </h4>
          <div className="space-y-4 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
            {lowStockItems.length === 0 && expiringSoon.length === 0 && (
              <div className="flex flex-col items-center justify-center py-10 text-slate-300">
                <i className="fas fa-check-circle fa-3x mb-2"></i>
                <p>All stock levels are optimal</p>
              </div>
            )}
            {lowStockItems.map(item => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="font-bold text-red-900">{item.name}</span>
                </div>
                <span className="text-xs font-black text-red-700 bg-white px-2 py-1 rounded-lg border border-red-100">
                  {item.currentStock} / {item.minStockLevel} {item.unit}
                </span>
              </div>
            ))}
            {expiringSoon.map(item => (
              <div key={`exp-${item.id}`} className="flex items-center justify-between p-3 bg-amber-50 rounded-xl border border-amber-100">
                <div className="flex items-center space-x-3 text-amber-900">
                  <i className="fas fa-hourglass-half animate-spin-slow"></i>
                  <span className="font-bold">{item.name}</span>
                </div>
                <span className="text-xs font-black text-amber-700 bg-white px-2 py-1 rounded-lg border border-amber-100">
                  Expires: {item.expiryDate}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
