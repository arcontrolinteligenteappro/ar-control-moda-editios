import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Truck, 
  UserCircle, 
  FileText, 
  Settings, 
  DollarSign, 
  CreditCard,
  ShoppingBag,
  BarChart3,
  LogOut
} from 'lucide-react';

const MainMenu: React.FC = () => {
  const menuItems = [
    { title: 'Clientes', icon: Users, path: '/customers', color: 'bg-blue-100 text-blue-600' },
    { title: 'Caja', icon: DollarSign, path: '/cash', color: 'bg-emerald-100 text-emerald-600' },
    { title: 'Proveedores', icon: Truck, path: '/suppliers', color: 'bg-amber-100 text-amber-600' },
    { title: 'Empleados', icon: UserCircle, path: '/employees', color: 'bg-purple-100 text-purple-600' },
    { title: 'Compras', icon: ShoppingBag, path: '/purchases', color: 'bg-cyan-100 text-cyan-600' },
    { title: 'Reportes', icon: FileText, path: '/reports', color: 'bg-rose-100 text-rose-600' },
    { title: 'Estadísticas', icon: BarChart3, path: '/', color: 'bg-indigo-100 text-indigo-600' },
    { title: 'Créditos', icon: CreditCard, path: '/credits', color: 'bg-teal-100 text-teal-600' },
    { title: 'Configuración', icon: Settings, path: '/settings', color: 'bg-slate-100 text-slate-600' },
  ];

  return (
    <div className="p-4 bg-slate-50 min-h-screen pb-24">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Menú General</h1>
        <p className="text-slate-500 text-sm">Administración Integral ModaClic</p>
      </header>

      <div className="grid grid-cols-3 gap-4">
        {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
                <Link 
                    key={index} 
                    to={item.path}
                    className="flex flex-col items-center justify-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100 active:scale-95 transition-transform"
                >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${item.color}`}>
                        <Icon size={24} />
                    </div>
                    <span className="text-xs font-semibold text-slate-700">{item.title}</span>
                </Link>
            )
        })}
      </div>

      <div className="mt-8 bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-800 mb-2">Información de Licencia</h3>
        <p className="text-xs text-slate-500">ModaClic Mobile v2.0</p>
        <p className="text-xs text-slate-500 mb-4">Licencia Activa: Boutique Premium</p>
        
        <button className="w-full flex items-center justify-center gap-2 p-3 bg-slate-100 rounded-xl text-slate-600 text-sm font-medium">
            <LogOut size={16} /> Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default MainMenu;