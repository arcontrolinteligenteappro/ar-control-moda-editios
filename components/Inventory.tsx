import React, { useState } from 'react';
import { Search, Filter, Plus, Shirt, Tag, AlertCircle, X } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { generateProductDescription } from '../services/geminiService';
import { ProductCategory } from '../types';

const Inventory: React.FC = () => {
  const [filter, setFilter] = useState('');
  const [generatedDesc, setGeneratedDesc] = useState<string | null>(null);
  const [loadingDesc, setLoadingDesc] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleGenerateDesc = async (name: string, cat: string) => {
    setLoadingDesc(true);
    const desc = await generateProductDescription(name, cat);
    setGeneratedDesc(desc);
    setLoadingDesc(false);
  }

  return (
    <div className="p-4 pb-24 space-y-4">
        <header className="flex justify-between items-center mb-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Inventario</h1>
                <p className="text-slate-500 text-sm">Gestiona tus productos, tallas y stock.</p>
            </div>
            <button 
                onClick={() => setIsAddModalOpen(true)}
                className="bg-slate-900 text-white p-2 rounded-xl shadow-lg"
            >
                <Plus size={24} />
            </button>
        </header>

        {/* Search & Filter */}
        <div className="flex gap-2">
            <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Buscar SKU, Nombre..."
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-rose-500"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                />
            </div>
            <button className="bg-white border border-slate-200 p-2 rounded-lg text-slate-600">
                <Filter size={20} />
            </button>
        </div>

        {/* Product List */}
        <div className="space-y-3">
            {MOCK_PRODUCTS.filter(p => p.name.toLowerCase().includes(filter.toLowerCase())).map(product => {
                const totalStock = product.variants.reduce((acc, v) => acc + v.stock, 0);
                const isLowStock = totalStock < 10;

                return (
                    <div key={product.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="flex p-3 gap-3">
                            <div className="w-16 h-20 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-semibold text-slate-800">{product.name}</h3>
                                    <span className="font-bold text-slate-900">${product.price}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                                    <Tag size={12} /> 
                                    <span>{product.category}</span>
                                    {isLowStock && (
                                        <span className="flex items-center gap-1 text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full font-medium">
                                            <AlertCircle size={10} /> Stock Bajo
                                        </span>
                                    )}
                                </div>
                                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                                    {product.variants.map(v => (
                                        <span key={v.id} className="flex-shrink-0 text-[10px] bg-slate-50 border border-slate-200 px-2 py-1 rounded text-slate-600">
                                            {v.size} / {v.color}: <strong>{v.stock}</strong>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-50 px-3 py-2 flex justify-end gap-2 border-t border-slate-100">
                             <button 
                                onClick={() => handleGenerateDesc(product.name, product.category)}
                                className="text-xs text-rose-600 font-medium flex items-center gap-1"
                             >
                                <Shirt size={12} /> Crear Descripción AI
                             </button>
                        </div>
                    </div>
                );
            })}
        </div>

        {/* Add Product Modal */}
        {isAddModalOpen && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
                <div className="bg-white w-full md:w-[500px] h-[90vh] md:h-auto rounded-t-3xl md:rounded-2xl p-6 overflow-y-auto">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold">Nuevo Producto</h2>
                        <button onClick={() => setIsAddModalOpen(false)} className="bg-slate-100 p-2 rounded-full"><X size={20}/></button>
                    </div>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Nombre del Producto</label>
                            <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl" placeholder="Ej. Vestido Gala" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">Precio Venta</label>
                                <input type="number" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl" placeholder="0.00" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">Costo Compra</label>
                                <input type="number" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl" placeholder="0.00" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Categoría</label>
                            <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl">
                                <option>{ProductCategory.CLOTHING}</option>
                                <option>{ProductCategory.SHOES}</option>
                                <option>{ProductCategory.ACCESSORIES}</option>
                            </select>
                        </div>
                        
                        <div className="border-t border-slate-100 pt-4">
                            <h3 className="font-semibold text-sm mb-3">Variantes Iniciales</h3>
                            <div className="grid grid-cols-3 gap-2 mb-2">
                                <input type="text" placeholder="Talla" className="p-2 bg-slate-50 rounded-lg text-sm border border-slate-200"/>
                                <input type="text" placeholder="Color" className="p-2 bg-slate-50 rounded-lg text-sm border border-slate-200"/>
                                <input type="number" placeholder="Stock" className="p-2 bg-slate-50 rounded-lg text-sm border border-slate-200"/>
                            </div>
                            <button className="text-rose-600 text-sm font-medium flex items-center gap-1">
                                <Plus size={16} /> Agregar otra variante
                            </button>
                        </div>

                        <div className="pt-4 flex gap-3">
                            <button onClick={() => setIsAddModalOpen(false)} className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-bold">Guardar</button>
                        </div>
                    </form>
                </div>
            </div>
        )}

        {/* AI Modal Result */}
        {generatedDesc && (
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-6 z-50">
                <div className="bg-white rounded-2xl p-6 w-full max-w-md">
                    <h3 className="text-lg font-bold mb-2">✨ Descripción Generada</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4 whitespace-pre-line">
                        {generatedDesc}
                    </p>
                    <button 
                        onClick={() => setGeneratedDesc(null)}
                        className="w-full bg-slate-900 text-white py-3 rounded-xl font-medium"
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        )}
        
        {loadingDesc && (
             <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
                <div className="bg-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm font-medium">Generando magia...</span>
                </div>
             </div>
        )}
    </div>
  );
};

export default Inventory;