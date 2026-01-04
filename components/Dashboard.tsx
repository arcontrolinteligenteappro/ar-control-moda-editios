import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Package, Users, ShoppingBag } from 'lucide-react';
import { MOCK_SALES, MOCK_KPIS } from '../constants';

const Dashboard: React.FC = () => {
  // Aggregate mock sales for chart
  const salesData = [
    { name: 'Lun', venta: 4000 },
    { name: 'Mar', venta: 3000 },
    { name: 'Mie', venta: 2000 },
    { name: 'Jue', venta: 2780 },
    { name: 'Vie', venta: 1890 },
    { name: 'Sab', venta: 6390 },
    { name: 'Dom', venta: 3490 },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'DollarSign': return <DollarSign className="w-6 h-6 text-emerald-500" />;
      case 'Package': return <Package className="w-6 h-6 text-blue-500" />;
      case 'Users': return <Users className="w-6 h-6 text-purple-500" />;
      default: return <ShoppingBag className="w-6 h-6 text-gray-500" />;
    }
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Resumen Ejecutivo</h1>
        <p className="text-slate-500 text-sm">Bienvenido de nuevo, Administrador</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {MOCK_KPIS.map((kpi, index) => (
          <div key={index} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <div className="p-2 bg-slate-50 rounded-lg">
                {getIcon(kpi.icon)}
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1 ${kpi.trend >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                {kpi.trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {Math.abs(kpi.trend)}%
              </span>
            </div>
            <div>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wide">{kpi.label}</p>
              <h3 className="text-xl font-bold text-slate-800">{kpi.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Weekly Sales Chart */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Flujo de Ventas Semanal</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 12}} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 12}} 
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="venta" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-slate-800">Últimas Transacciones</h2>
            <button className="text-rose-500 text-sm font-medium">Ver todo</button>
          </div>
          <div className="space-y-4">
            {MOCK_SALES.slice(0, 4).map((sale) => (
              <div key={sale.id} className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${sale.status === 'completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-orange-100 text-orange-600'}`}>
                    <ShoppingBag size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Venta #{sale.id.toUpperCase()}</p>
                    <p className="text-xs text-slate-500">{sale.date} • {sale.items} Artículos</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-800">${sale.total.toFixed(2)}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full capitalize ${sale.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'}`}>
                    {sale.status === 'refunded' ? 'Devolución' : 'Completado'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;