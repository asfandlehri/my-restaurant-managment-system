
import React from 'react';
import { MenuItem, InventoryItem } from '../types';

interface RecipeManagerProps {
  menu: MenuItem[];
  inventory: InventoryItem[];
  onSale: (menuItem: MenuItem) => void;
}

const RecipeManager: React.FC<RecipeManagerProps> = ({ menu, inventory, onSale }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {menu.map(dish => (
        <div key={dish.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
          <div className="bg-slate-900 p-4 text-white">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold">{dish.name}</h3>
              <span className="text-emerald-400 font-bold">Rs. {dish.price}</span>
            </div>
          </div>
          <div className="p-4">
            <h4 className="text-xs font-bold uppercase text-slate-400 mb-3 tracking-wider">Ingredients per Serving</h4>
            <div className="space-y-3 mb-6">
              {dish.ingredients.map(ing => {
                const item = inventory.find(i => i.id === ing.itemId);
                return (
                  <div key={ing.itemId} className="flex justify-between items-center text-sm">
                    <span className="text-slate-600">{item?.name}</span>
                    <span className="font-medium text-slate-900">{ing.quantity} {item?.unit}</span>
                  </div>
                );
              })}
            </div>
            <button 
              onClick={() => onSale(dish)}
              className="w-full bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-700 font-bold py-2.5 rounded-lg transition-all flex items-center justify-center space-x-2"
            >
              <i className="fas fa-cash-register"></i>
              <span>Go to Billing</span>
            </button>
          </div>
        </div>
      ))}
      <div className="bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 text-slate-400 hover:text-slate-600 hover:border-slate-300 transition-all cursor-pointer">
        <i className="fas fa-plus-circle fa-2x mb-2"></i>
        <span className="font-semibold">Custom Dish</span>
      </div>
    </div>
  );
};

export default RecipeManager;
