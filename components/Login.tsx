
import React from 'react';
import { UserRole, User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const users: User[] = [
    { id: 'u1', name: 'Admin User', role: UserRole.ADMIN },
    { id: 'u2', name: 'Inventory Manager', role: UserRole.MANAGER },
    { id: 'u3', name: 'Floor Staff', role: UserRole.STAFF },
  ];

  return (
    <div className="fixed inset-0 bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg shadow-blue-500/30">
            <i className="fas fa-utensils fa-2x"></i>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800">RESTOSTOCK PRO</h1>
          <p className="text-slate-500 mt-2">Select a profile to continue</p>
        </div>

        <div className="space-y-3">
          {users.map((user) => (
            <button
              key={user.id}
              onClick={() => onLogin(user)}
              className="w-full flex items-center justify-between p-4 rounded-xl border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 transition-all group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                  <i className={`fas ${user.role === UserRole.ADMIN ? 'fa-user-shield' : user.role === UserRole.MANAGER ? 'fa-user-tie' : 'fa-user'}`}></i>
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-800">{user.name}</p>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">{user.role}</p>
                </div>
              </div>
              <i className="fas fa-chevron-right text-slate-300 group-hover:text-blue-500"></i>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Login;
