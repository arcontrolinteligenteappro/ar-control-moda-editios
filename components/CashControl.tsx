import React, { useState } from 'react';
import { ChevronLeft, ArrowUpCircle, ArrowDownCircle, DollarSign, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CashMovement } from '../types';

const CashControl: React.FC = () => {
  const [balance, setBalance] = useState(3500.00);
  const [movements, setMovements] = useState<CashMovement[]>([
    { id: '1', type: 'in', category: 'opening', amount: 2000, description: 'Caja Inicial', timestamp: '09:00 AM' },
    { id: '2', type: 'in', category: 'sale', amount: 1200, description: 'Ventas Efectivo', timestamp: '10:30 AM' },
    { id: '3', type: 'out', category: 'expense', amount: 300, description: 'Pago Limpieza', timestamp: '11:15 AM' },
    { id: '4', type: 'in', category: 'sale', amount: 600, description: 'Ventas Efectivo', timestamp: '01:00 PM' },
  ]);

  return (
    <div className="p-4 bg-slate-50 min-h-screen pb-24">
       <header className="flex items-center gap-3 mb-6">
        <Link to="/menu" className="p-2 bg-white rounded-lg border border-slate-200">
            <ChevronLeft size={20} className="text-slate-600"/>
        </Link>
        <div>
            <h1 className="text-2xl font-bold text-slate-800">Control de Caja</h1>
            <p className="text-slate-500 text-sm">Flujo de efectivo diario</p>
        </div>
      </header>

      {/* Balance Card */}
      <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-lg shadow-emerald-200 mb-6">
        <p className="text-emerald-100 text-sm font-medium mb-1">Saldo en Caja</p>
        <h2 className="text-4xl font-bold mb-6">${balance.toFixed(2)}</h2>
        <div className="flex gap-3">
            <button className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-xl flex flex-col items-center">
                <ArrowUpCircle className="mb-1 text-emerald-200" size={24} />
                <span className="text-xs font-bold">Ingreso</span>
            </button>
            <button className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-xl flex flex-col items-center">
                <ArrowDownCircle className="mb-1 text-red-200" size={24} />
                <span className="text-xs font-bold">Retiro/Gasto</span>
            </button>
            <button className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-xl flex flex-col items-center">
                <Wallet className="mb-1 text-blue-200" size={24} />
                <span className="text-xs font-bold">Corte Z</span>
            </button>
        </div>
      </div>

      {/* Movements */}
      <h3 className="font-bold text-slate-800 mb-3">Movimientos del Día</h3>
      <div className="space-y-3">
        {movements.map(mov => (
            <div key={mov.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${mov.type === 'in' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                        {mov.type === 'in' ? <ArrowUpCircle size={20} /> : <ArrowDownCircle size={20} />}
                    </div>
                    <div>
                        <p className="font-semibold text-slate-800 text-sm">{mov.description}</p>
                        <p className="text-xs text-slate-400">{mov.timestamp}</p>
                    </div>
                </div>
                <span className={`font-bold ${mov.type === 'in' ? 'text-emerald-600' : 'text-slate-800'}`}>
                    {mov.type === 'in' ? '+' : '-'}${mov.amount.toFixed(2)}
                </span>
            </div>
        ))}
      </div>
    </div>
  );
};

export default CashControl;