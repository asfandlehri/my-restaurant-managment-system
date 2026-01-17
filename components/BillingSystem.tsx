
import React, { useState, useEffect } from 'react';
import { MenuItem, InventoryItem, Sale } from '../types';
import { EnhancedMenuItem } from '../constants';

interface BillingSystemProps {
  menu: EnhancedMenuItem[];
  inventory: InventoryItem[];
  onCompleteSale: (sale: Sale) => void;
}

interface CartItem {
  menuItem: EnhancedMenuItem;
  quantity: number;
}

const BillingSystem: React.FC<BillingSystemProps> = ({ menu, inventory, onCompleteSale }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showReceipt, setShowReceipt] = useState<Sale | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [customerInfo, setCustomerInfo] = useState({ name: '', table: '', notes: '' });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const addToCart = (item: EnhancedMenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.menuItem.id === item.id);
      if (existing) {
        return prev.map(c => c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(c => {
      if (c.menuItem.id === id) {
        const newQty = Math.max(1, c.quantity + delta);
        return { ...c, quantity: newQty };
      }
      return c;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(c => c.menuItem.id !== id));
  };

  const subtotal = cart.reduce((acc, curr) => acc + (curr.menuItem.price * curr.quantity), 0);
  const tax = subtotal * 0.05; // 5% GST
  const total = subtotal + tax;

  const handleCheckout = (method: 'Cash' | 'Card') => {
    if (cart.length === 0) return;

    const sale: Sale = {
      id: `ORD-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      items: cart.map(c => ({
        menuItemId: c.menuItem.id,
        name: c.menuItem.name,
        quantity: c.quantity,
        price: c.menuItem.price
      })),
      subtotal,
      tax,
      total,
      timestamp: new Date().toISOString(),
      paymentMethod: method
    };

    onCompleteSale(sale);
    setShowReceipt(sale);
    setCart([]);
    setCustomerInfo({ name: '', table: '', notes: '' });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-160px)]">
      {/* Menu Area */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="mb-6 flex justify-between items-center bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
           <div>
             <h2 className="text-2xl font-black text-slate-800 tracking-tight">Digital Menu</h2>
             <p className="text-sm text-slate-400">Add dishes to the customer's current order</p>
           </div>
           <div className="text-right bg-slate-50 px-5 py-2 rounded-2xl border border-slate-100 flex flex-col items-end">
             <p className="text-lg font-mono font-bold text-blue-600">
               {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
             </p>
             <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest leading-none mt-1">
               {currentTime.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
             </p>
           </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 overflow-y-auto pr-2 custom-scrollbar">
          {menu.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 hover:border-blue-500 hover:shadow-xl transition-all overflow-hidden group flex flex-col relative"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-blue-600 font-black text-sm shadow-lg">
                  Rs. {item.price}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-black text-slate-800 text-lg">{item.name}</h3>
                <p className="text-xs text-slate-400 mt-1 mb-4 leading-relaxed line-clamp-2">{item.description}</p>
                <button 
                  onClick={() => addToCart(item)}
                  className="w-full mt-auto bg-slate-900 text-white py-3.5 rounded-2xl font-black flex items-center justify-center space-x-2 hover:bg-blue-600 transition-all shadow-sm active:scale-95"
                >
                  <i className="fas fa-plus"></i>
                  <span>Add To Order</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* POS Checkout Sidebar */}
      <div className="w-full lg:w-[420px] bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-right-8 duration-500">
        <div className="p-7 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h3 className="text-xl font-black text-slate-800 flex items-center">
            <i className="fas fa-shopping-basket mr-3 text-emerald-500"></i>
            Active Cart
          </h3>
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black">{cart.length} ITEMS</span>
        </div>

        {/* Customer & Notes Info */}
        <div className="p-6 space-y-4 border-b border-slate-50 bg-white">
          <div className="grid grid-cols-2 gap-3">
             <div className="space-y-1">
               <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-1">Table #</label>
               <input 
                type="text" 
                placeholder="Ex: 05" 
                className="w-full bg-slate-50 border-none rounded-xl text-sm font-bold py-3 px-4 focus:ring-2 focus:ring-blue-500"
                value={customerInfo.table}
                onChange={(e) => setCustomerInfo({...customerInfo, table: e.target.value})}
               />
             </div>
             <div className="space-y-1">
               <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-1">Customer</label>
               <input 
                type="text" 
                placeholder="Name" 
                className="w-full bg-slate-50 border-none rounded-xl text-sm font-bold py-3 px-4 focus:ring-2 focus:ring-blue-500"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
               />
             </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-1">Special Order Notes</label>
            <textarea 
              rows={2}
              placeholder="E.g. Extra spicy, no onions, gluten free..."
              className="w-full bg-slate-50 border-none rounded-xl text-sm font-medium py-3 px-4 focus:ring-2 focus:ring-blue-500 resize-none placeholder:text-slate-300"
              value={customerInfo.notes}
              onChange={(e) => setCustomerInfo({...customerInfo, notes: e.target.value})}
            ></textarea>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-4 opacity-40 py-20">
              <i className="fas fa-utensils fa-3x"></i>
              <p className="font-bold text-sm text-center px-10 leading-tight">Your cart is empty.<br/>Select items to begin order.</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.menuItem.id} className="flex flex-col space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 group animate-in slide-in-from-right-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-black text-slate-800 leading-tight">{item.menuItem.name}</p>
                    <p className="text-[10px] font-bold text-blue-600 uppercase mt-1">Rs. {item.menuItem.price}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.menuItem.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                    <i className="fas fa-times-circle text-lg"></i>
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center bg-white rounded-xl border border-slate-200 px-2 py-1 space-x-4">
                    <button onClick={() => updateQuantity(item.menuItem.id, -1)} className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors"><i className="fas fa-minus text-xs"></i></button>
                    <span className="font-bold text-sm min-w-[20px] text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.menuItem.id, 1)} className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors"><i className="fas fa-plus text-xs"></i></button>
                  </div>
                  <span className="font-black text-slate-900">Rs. {item.menuItem.price * item.quantity}</span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-7 bg-slate-900 text-white space-y-4 rounded-t-[2.5rem] shadow-2xl">
          <div className="space-y-2 text-sm opacity-70">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-mono">Rs. {subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>GST (5%)</span>
              <span className="font-mono">Rs. {tax.toFixed(0)}</span>
            </div>
          </div>
          <div className="flex justify-between text-2xl font-black pt-2 border-t border-white/10">
            <span>Total</span>
            <span className="text-emerald-400 font-mono">Rs. {total.toFixed(0)}</span>
          </div>

          <div className="grid grid-cols-1 gap-3 mt-4">
            <button 
              onClick={() => handleCheckout('Cash')}
              className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-black text-lg hover:bg-emerald-400 transition-all disabled:opacity-30 flex items-center justify-center space-x-3 shadow-xl shadow-emerald-500/20 active:scale-95"
              disabled={cart.length === 0}
            >
              <i className="fas fa-check-circle"></i>
              <span>COMPLETE & PRINT</span>
            </button>
            <div className="flex space-x-3">
              <button 
                onClick={() => handleCheckout('Card')}
                className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl font-bold transition-all disabled:opacity-30 text-xs active:scale-95"
                disabled={cart.length === 0}
              >
                Card Payment
              </button>
              <button 
                onClick={() => setCart([])}
                className="px-5 bg-red-500/20 hover:bg-red-500/40 text-red-300 py-3 rounded-xl transition-all disabled:opacity-30 active:scale-95"
                disabled={cart.length === 0}
              >
                <i className="fas fa-trash-alt"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Receipt Modal */}
      {showReceipt && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] w-full max-w-sm overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <div className="p-10 text-center bg-slate-50 border-b border-slate-100">
              <div className="w-20 h-20 bg-emerald-500 text-white rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-12 shadow-xl shadow-emerald-500/20">
                <i className="fas fa-receipt fa-2x"></i>
              </div>
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Order Completed</h2>
              <p className="text-slate-400 font-mono text-xs mt-2">{showReceipt.id}</p>
            </div>
            
            <div className="px-10 py-8 space-y-6">
              <div className="space-y-4">
                {showReceipt.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <div className="flex-1">
                      <p className="font-black text-slate-800 text-sm">{item.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold">{item.quantity} x Rs. {item.price}</p>
                    </div>
                    <span className="font-mono font-bold text-slate-900">Rs. {item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="bg-slate-50 p-6 rounded-[2rem] space-y-2 border border-slate-100">
                <div className="flex justify-between text-xs font-bold text-slate-400">
                  <span>SUBTOTAL</span>
                  <span>Rs. {showReceipt.subtotal}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-400">
                  <span>GST (5%)</span>
                  <span>Rs. {showReceipt.tax.toFixed(0)}</span>
                </div>
                <div className="flex justify-between font-black text-lg text-blue-600 pt-3 border-t border-slate-200">
                  <span>PAID TOTAL</span>
                  <span>Rs. {showReceipt.total.toFixed(0)}</span>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-3">
              <button 
                onClick={() => window.print()} 
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-black transition-all"
              >
                PRINT INVOICE
              </button>
              <button 
                onClick={() => setShowReceipt(null)} 
                className="w-full bg-slate-100 text-slate-500 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all"
              >
                DISMISS
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingSystem;
