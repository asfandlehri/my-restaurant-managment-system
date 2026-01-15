
import React, { useState, useEffect } from 'react';
import { MenuItem, InventoryItem, Sale } from '../types';

interface BillingSystemProps {
  menu: MenuItem[];
  inventory: InventoryItem[];
  onCompleteSale: (sale: Sale) => void;
}

interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

const BillingSystem: React.FC<BillingSystemProps> = ({ menu, inventory, onCompleteSale }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showReceipt, setShowReceipt] = useState<Sale | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.menuItem.id === item.id);
      if (existing) {
        return prev.map(c => c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(c => c.menuItem.id !== id));
  };

  const subtotal = cart.reduce((acc, curr) => acc + (curr.menuItem.price * curr.quantity), 0);
  const tax = subtotal * 0.05; // Adjusted to 5% for local food tax
  const total = subtotal + tax;

  const handleCheckout = (method: 'Cash' | 'Card') => {
    if (cart.length === 0) return;

    const sale: Sale = {
      id: `PKR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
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
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-160px)]">
      {/* Menu Grid */}
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
           <div>
             <h2 className="text-xl font-black text-slate-800">Menu Selection</h2>
             <p className="text-xs text-slate-400">Select items to generate PKR receipt</p>
           </div>
           <div className="text-right">
             <p className="text-lg font-mono font-bold text-blue-600">
               {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
             </p>
             <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">
               {currentTime.toLocaleDateString([], { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
             </p>
           </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {menu.map(item => (
            <button
              key={item.id}
              onClick={() => addToCart(item)}
              className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-500 hover:shadow-md transition-all text-left group"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <i className="fas fa-utensils"></i>
                </span>
                <span className="text-emerald-600 font-black text-lg">Rs. {item.price}</span>
              </div>
              <h3 className="font-bold text-slate-800">{item.name}</h3>
              <p className="text-[10px] text-slate-400 uppercase font-bold mt-1">Available</p>
            </button>
          ))}
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className="w-full lg:w-96 bg-white rounded-3xl shadow-xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50">
          <h3 className="text-lg font-black text-slate-800 flex items-center">
            <i className="fas fa-shopping-cart mr-2 text-blue-500"></i>
            Current Order
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-3">
              <i className="fas fa-receipt fa-3x opacity-20"></i>
              <p className="font-medium">Cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.menuItem.id} className="flex justify-between items-center group">
                <div className="flex-1">
                  <p className="font-bold text-slate-800 text-sm">{item.menuItem.name}</p>
                  <p className="text-xs text-slate-400">Qty: {item.quantity} x {item.menuItem.price}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="font-bold text-slate-900">Rs. {item.menuItem.price * item.quantity}</span>
                  <button onClick={() => removeFromCart(item.menuItem.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                    <i className="fas fa-times-circle"></i>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Subtotal</span>
            <span className="font-bold text-slate-800">Rs. {subtotal}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">GST (5%)</span>
            <span className="font-bold text-slate-800">Rs. {tax.toFixed(0)}</span>
          </div>
          <div className="flex justify-between text-xl border-t border-slate-200 pt-3">
            <span className="font-black text-slate-900">Total</span>
            <span className="font-black text-blue-600">Rs. {total.toFixed(0)}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6">
            <button 
              onClick={() => handleCheckout('Cash')}
              className="bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-black transition-all disabled:opacity-50"
              disabled={cart.length === 0}
            >
              Cash
            </button>
            <button 
              onClick={() => handleCheckout('Card')}
              className="bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all disabled:opacity-50 shadow-lg shadow-blue-500/20"
              disabled={cart.length === 0}
            >
              Online/Card
            </button>
          </div>
        </div>
      </div>

      {/* Receipt Modal */}
      {showReceipt && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-8 text-center border-b border-dashed border-slate-200">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-check fa-2x"></i>
              </div>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest">Order Success</h2>
              <p className="text-slate-500 text-sm mt-1">{showReceipt.id}</p>
            </div>
            
            <div className="p-8 space-y-6 font-mono text-xs">
              <div className="flex justify-between">
                <span>DATE:</span>
                <span>{new Date(showReceipt.timestamp).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span>TIME:</span>
                <span>{new Date(showReceipt.timestamp).toLocaleTimeString()}</span>
              </div>
              <div className="border-t border-slate-100 pt-4 space-y-2">
                {showReceipt.items.map((item, i) => (
                  <div key={i} className="flex justify-between">
                    <span>{item.quantity}x {item.name}</span>
                    <span>Rs. {item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-100 pt-4 space-y-1">
                <div className="flex justify-between">
                  <span>SUBTOTAL:</span>
                  <span>Rs. {showReceipt.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST:</span>
                  <span>Rs. {showReceipt.tax.toFixed(0)}</span>
                </div>
                <div className="flex justify-between font-black text-sm pt-2">
                  <span>TOTAL:</span>
                  <span>Rs. {showReceipt.total.toFixed(0)}</span>
                </div>
              </div>
              <div className="text-center pt-4 text-slate-400">
                <p>PAID VIA {showReceipt.paymentMethod.toUpperCase()}</p>
                <p className="mt-2 font-sans italic">Shukriya for choosing us!</p>
              </div>
            </div>

            <div className="p-6 bg-slate-50 flex space-x-3">
              <button 
                onClick={() => window.print()} 
                className="flex-1 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-100 transition-all flex items-center justify-center space-x-2"
              >
                <i className="fas fa-print"></i>
                <span>Print</span>
              </button>
              <button 
                onClick={() => setShowReceipt(null)} 
                className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingSystem;
