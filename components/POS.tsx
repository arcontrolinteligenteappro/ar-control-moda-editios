import React, { useState, useMemo } from 'react';
import { Search, ShoppingCart, Plus, Minus, Trash2, X, CreditCard, Banknote, User, Clock } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_CUSTOMERS } from '../constants';
import { Product, CartItem, Variant, Customer } from '../types';

const POS: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'payment' | 'success'>('cart');
  
  // New features
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isLayaway, setIsLayaway] = useState(false);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const addToCart = (product: Product, variant: Variant) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedVariant.id === variant.id);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedVariant.id === variant.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, selectedVariant: variant, quantity: 1 }];
    });
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string, variantId: string) => {
    setCart(prev => prev.filter(item => !(item.id === itemId && item.selectedVariant.id === variantId)));
  };

  const updateQuantity = (itemId: string, variantId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === itemId && item.selectedVariant.id === variantId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    setCheckoutStep('success');
    setTimeout(() => {
      setCart([]);
      setSelectedCustomer(null);
      setIsLayaway(false);
      setCheckoutStep('cart');
      setIsCartOpen(false);
    }, 2000);
  };

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col md:flex-row bg-slate-50 relative overflow-hidden">
      
      {/* Product Grid Area */}
      <div className="flex-1 flex flex-col h-full">
        {/* Search Bar */}
        <div className="p-4 bg-white shadow-sm z-10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Buscar producto..." 
              className="w-full pl-10 pr-4 py-3 bg-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 text-slate-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-24 md:pb-4">
            {filteredProducts.map(product => (
              <div 
                key={product.id} 
                onClick={() => setSelectedProduct(product)}
                className="bg-white rounded-xl shadow-sm overflow-hidden active:scale-95 transition-transform duration-100 cursor-pointer"
              >
                <div className="aspect-[3/4] bg-slate-200 relative">
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 pt-8">
                    <p className="text-white font-bold">${product.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-medium text-slate-800 line-clamp-1">{product.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{product.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Floating Cart Button */}
      {!isCartOpen && cart.length > 0 && (
        <button 
          onClick={() => setIsCartOpen(true)}
          className="md:hidden fixed bottom-24 right-4 bg-rose-600 text-white p-4 rounded-full shadow-lg z-30 flex items-center justify-center"
        >
          <ShoppingCart size={24} />
          <span className="absolute -top-1 -right-1 bg-white text-rose-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border border-rose-600">
            {cartItemsCount}
          </span>
        </button>
      )}

      {/* Cart Sidebar / Drawer */}
      <div className={`
        fixed md:relative inset-y-0 right-0 w-full md:w-96 bg-white shadow-2xl transform transition-transform duration-300 z-40 flex flex-col
        ${isCartOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
      `}>
        {/* Cart Header */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <ShoppingCart className="text-rose-500" />
            Ticket de Venta
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="md:hidden p-2 hover:bg-slate-100 rounded-full">
            <X size={20} />
          </button>
        </div>

        {/* Customer Selector */}
        <div className="p-3 border-b border-slate-100">
            {selectedCustomer ? (
                <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-200 text-blue-700 p-1.5 rounded-full"><User size={16} /></div>
                        <div>
                            <p className="text-sm font-bold text-blue-900">{selectedCustomer.name}</p>
                            <p className="text-xs text-blue-600">{selectedCustomer.points} pts</p>
                        </div>
                    </div>
                    <button onClick={() => setSelectedCustomer(null)} className="text-blue-400"><X size={16}/></button>
                </div>
            ) : (
                <button 
                    onClick={() => setIsCustomerModalOpen(true)}
                    className="w-full py-3 border border-dashed border-slate-300 rounded-xl text-slate-500 text-sm font-medium flex items-center justify-center gap-2 hover:bg-slate-50 hover:border-slate-400 hover:text-slate-600"
                >
                    <User size={18} /> Asignar Cliente
                </button>
            )}
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <ShoppingCart size={48} className="mb-4 opacity-20" />
              <p>El carrito está vacío</p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={`${item.id}-${item.selectedVariant.id}`} className="flex gap-3 items-start p-3 bg-slate-50 rounded-xl">
                <div className="w-16 h-16 bg-white rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.imageUrl} className="w-full h-full object-cover" alt="" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-slate-800">{item.name}</h4>
                  <p className="text-xs text-slate-500 mb-2">
                    Talla: {item.selectedVariant.size} • {item.selectedVariant.color}
                  </p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3 bg-white rounded-lg px-2 py-1 border border-slate-200">
                      <button onClick={() => updateQuantity(item.id, item.selectedVariant.id, -1)} className="p-1 text-slate-600"><Minus size={14} /></button>
                      <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.selectedVariant.id, 1)} className="p-1 text-slate-600"><Plus size={14} /></button>
                    </div>
                    <p className="text-sm font-bold text-slate-800">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id, item.selectedVariant.id)}
                  className="text-rose-400 hover:text-rose-600 p-1"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer */}
        {cart.length > 0 && (
          <div className="p-4 bg-white border-t border-slate-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            {checkoutStep === 'cart' ? (
              <>
                 <div className="flex items-center justify-between mb-4 bg-slate-50 p-2 rounded-lg">
                    <span className="text-sm font-medium text-slate-600 flex items-center gap-2">
                        <Clock size={16} /> ¿Es un Apartado?
                    </span>
                    <button 
                        onClick={() => setIsLayaway(!isLayaway)}
                        className={`w-12 h-6 rounded-full transition-colors relative ${isLayaway ? 'bg-purple-500' : 'bg-slate-300'}`}
                    >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${isLayaway ? 'left-7' : 'left-1'}`}></div>
                    </button>
                 </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-slate-500 text-sm">
                    <span>Subtotal</span>
                    <span>${(cartTotal / 1.16).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500 text-sm">
                    <span>IVA (16%)</span>
                    <span>${(cartTotal - (cartTotal / 1.16)).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-slate-900 pt-2 border-t border-slate-100">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setCheckoutStep('payment')}
                  className={`w-full text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-transform ${isLayaway ? 'bg-purple-600 shadow-purple-200' : 'bg-rose-600 shadow-rose-200'}`}
                >
                  {isLayaway ? `Apartar ($${(cartTotal * 0.2).toFixed(2)} min)` : `Cobrar $${cartTotal.toFixed(2)}`}
                </button>
              </>
            ) : checkoutStep === 'payment' ? (
              <div className="space-y-3">
                 <h3 className="font-semibold text-center mb-4">Método de Pago {isLayaway && '(Anticipo)'}</h3>
                 <button onClick={handleCheckout} className="w-full flex items-center gap-3 p-4 bg-slate-100 rounded-xl hover:bg-slate-200 font-medium">
                    <Banknote className="text-emerald-600" /> Efectivo
                 </button>
                 <button onClick={handleCheckout} className="w-full flex items-center gap-3 p-4 bg-slate-100 rounded-xl hover:bg-slate-200 font-medium">
                    <CreditCard className="text-blue-600" /> Tarjeta Crédito/Débito
                 </button>
                 <button onClick={() => setCheckoutStep('cart')} className="w-full text-slate-500 py-2 text-sm">Cancelar</button>
              </div>
            ) : (
                <div className="text-center py-6">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${isLayaway ? 'bg-purple-100 text-purple-600' : 'bg-emerald-100 text-emerald-600'}`}>
                        {isLayaway ? <Clock size={32} /> : <Banknote size={32} />}
                    </div>
                    <h3 className={`text-xl font-bold ${isLayaway ? 'text-purple-700' : 'text-emerald-700'}`}>
                        {isLayaway ? 'Apartado Creado!' : '¡Venta Exitosa!'}
                    </h3>
                    <p className="text-sm text-slate-500">Ticket enviado digitalmente.</p>
                </div>
            )}
          </div>
        )}
      </div>

      {/* Customer Modal */}
      {isCustomerModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
            <div className="bg-white w-full md:w-96 p-4 h-[80vh] md:h-auto md:rounded-2xl rounded-t-2xl flex flex-col">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-lg">Seleccionar Cliente</h3>
                    <button onClick={() => setIsCustomerModalOpen(false)} className="bg-slate-100 p-2 rounded-full"><X size={16}/></button>
                </div>
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input type="text" placeholder="Buscar por nombre..." className="w-full bg-slate-100 pl-9 p-2 rounded-lg" />
                </div>
                <div className="flex-1 overflow-y-auto space-y-2">
                    {MOCK_CUSTOMERS.map(c => (
                        <button 
                            key={c.id} 
                            onClick={() => { setSelectedCustomer(c); setIsCustomerModalOpen(false); }}
                            className="w-full p-3 bg-slate-50 hover:bg-blue-50 border border-slate-100 rounded-xl flex items-center justify-between group"
                        >
                            <div className="text-left">
                                <p className="font-bold text-slate-800">{c.name}</p>
                                <p className="text-xs text-slate-500">{c.phone}</p>
                            </div>
                            <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">{c.points} pts</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
      )}

      {/* Variant Selector Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="relative">
              <img src={selectedProduct.imageUrl} alt="" className="w-full h-48 object-cover" />
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-2 right-2 bg-white/80 p-1 rounded-full text-slate-800"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-slate-800">{selectedProduct.name}</h3>
              <p className="text-rose-600 font-semibold mb-4">${selectedProduct.price.toFixed(2)}</p>
              
              <h4 className="text-sm font-medium text-slate-500 mb-2">Selecciona Talla/Color:</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {selectedProduct.variants.map(variant => (
                  <button
                    key={variant.id}
                    disabled={variant.stock === 0}
                    onClick={() => addToCart(selectedProduct, variant)}
                    className={`w-full flex justify-between items-center p-3 rounded-xl border ${
                      variant.stock > 0 
                        ? 'border-slate-200 hover:border-rose-500 hover:bg-rose-50 cursor-pointer' 
                        : 'border-slate-100 bg-slate-50 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 flex items-center justify-center bg-slate-200 rounded-lg text-xs font-bold text-slate-700">
                        {variant.size}
                      </span>
                      <span className="text-sm text-slate-700">{variant.color}</span>
                    </div>
                    <span className={`text-xs ${variant.stock < 3 ? 'text-red-500 font-bold' : 'text-emerald-600'}`}>
                      {variant.stock > 0 ? `${variant.stock} disp.` : 'Agotado'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default POS;