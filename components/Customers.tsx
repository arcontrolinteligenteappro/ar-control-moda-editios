import React, { useState } from 'react';
import { Search, Plus, User, Phone, Mail, Award, Edit2, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_CUSTOMERS } from '../constants';

const Customers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);

  const filtered = customers.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="p-4 bg-slate-50 min-h-screen pb-24">
      <header className="flex items-center gap-3 mb-6">
        <Link to="/menu" className="p-2 bg-white rounded-lg border border-slate-200">
            <ChevronLeft size={20} className="text-slate-600"/>
        </Link>
        <div>
            <h1 className="text-2xl font-bold text-slate-800">Clientes</h1>
            <p className="text-slate-500 text-sm">Gestiona tu cartera de clientes</p>
        </div>
      </header>

      {/* Toolbar */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
                type="text" 
                placeholder="Buscar cliente..." 
                className="w-full pl-10 pr-4 py-3 bg-white rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
            />
        </div>
        <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white p-3 rounded-xl shadow-lg shadow-blue-200"
        >
            <Plus size={24} />
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map(customer => (
            <div key={customer.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                        <User size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800">{customer.name}</h3>
                        <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                            <span className="flex items-center gap-1"><Phone size={10} /> {customer.phone}</span>
                            <span className="flex items-center gap-1 text-amber-500"><Award size={10} /> {customer.points} pts</span>
                        </div>
                    </div>
                </div>
                <button className="text-slate-400 p-2">
                    <Edit2 size={16} />
                </button>
            </div>
        ))}
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
            <div className="bg-white w-full md:w-96 p-6 rounded-t-3xl md:rounded-2xl animate-in slide-in-from-bottom duration-200">
                <h2 className="text-xl font-bold text-slate-800 mb-4">Nuevo Cliente</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Nombre Completo</label>
                        <input type="text" className="w-full p-3 bg-slate-50 rounded-lg border border-slate-200 focus:border-blue-500 outline-none" placeholder="Ej. Juan Pérez" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Teléfono</label>
                            <input type="tel" className="w-full p-3 bg-slate-50 rounded-lg border border-slate-200 focus:border-blue-500 outline-none" placeholder="555-0000" />
                        </div>
                        <div>
                             <label className="block text-xs font-medium text-slate-500 mb-1">Email</label>
                             <input type="email" className="w-full p-3 bg-slate-50 rounded-lg border border-slate-200 focus:border-blue-500 outline-none" placeholder="@email" />
                        </div>
                    </div>
                    <button onClick={() => setIsModalOpen(false)} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold mt-4">
                        Guardar Cliente
                    </button>
                    <button onClick={() => setIsModalOpen(false)} className="w-full text-slate-500 py-3 text-sm">
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Customers;