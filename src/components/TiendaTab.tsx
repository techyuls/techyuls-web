import React, { useState, useMemo } from 'react';
import { Search, Star, Sparkles, Filter, X, ShoppingCart, Percent, Laptop, CheckCircle2, Store, Cpu } from 'lucide-react';
import { productsData } from '../data';
import { Product, CurrencyCode, CURRENCIES } from '../types';

interface TiendaTabProps {
  onAddToCart: (product: Product, type: 'product' | 'course', qty?: number) => void;
  products?: Product[];
  selectedCurrency: CurrencyCode;
}

export const TiendaTab: React.FC<TiendaTabProps> = ({ onAddToCart, products = productsData, selectedCurrency }) => {
  const currencyConfig = CURRENCIES.find(c => c.code === selectedCurrency) || CURRENCIES[0];

  const formatPrice = (usdPrice: number) => {
    const converted = usdPrice * currencyConfig.rateFromUSD;
    return `${currencyConfig.symbol}${converted.toFixed(2)}`;
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [activeSuperCategory, setActiveSuperCategory] = useState<'todos' | 'software' | 'hardware'>('todos');
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalQuantity, setModalQuantity] = useState(1);

  // Filter products by search, super category, and sub-category
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchesSuper = true;
      if (activeSuperCategory === 'software') {
        matchesSuper = ['licencias', 'cuentas', 'combos'].includes(p.category);
      } else if (activeSuperCategory === 'hardware') {
        matchesSuper = ['almacenamiento', 'accesorios'].includes(p.category);
      }
      
      const matchesCategory = selectedCategory === 'todos' || p.category === selectedCategory;
      return matchesSearch && matchesSuper && matchesCategory;
    });
  }, [searchQuery, activeSuperCategory, selectedCategory, products]);

  const subCategories = useMemo(() => {
    if (activeSuperCategory === 'software') {
      return [
        { id: 'todos', label: 'TODOS EN SOFTWARE 💻' },
        { id: 'licencias', label: 'LICENCIAS GENERALES 🔐' },
        { id: 'cuentas', label: 'CUENTAS PREMIUM 💎' },
        { id: 'combos', label: 'COMBOS 🎁' },
      ];
    }
    if (activeSuperCategory === 'hardware') {
      return [
        { id: 'todos', label: 'TODOS EN HARDWARE 🔌' },
        { id: 'almacenamiento', label: 'ALMACENAMIENTO (SSD) 💾' },
        { id: 'accesorios', label: 'ACCESORIOS Y PERIFÉRICOS 🔌' },
      ];
    }
    return [
      { id: 'todos', label: 'TODOS LOS PRODUCTOS' },
      { id: 'licencias', label: 'LICENCIAS 🔐' },
      { id: 'cuentas', label: 'CUENTAS PREMIUM 💎' },
      { id: 'almacenamiento', label: 'ALMACENAMIENTO (SSD) 💾' },
      { id: 'accesorios', label: 'ACCESORIOS Y PERIFÉRICOS 🔌' },
      { id: 'combos', label: 'COMBOS 🎁' },
    ];
  }, [activeSuperCategory]);

  const handleOpenDetailModal = (product: Product) => {
    setSelectedProduct(product);
    setModalQuantity(1);
  };

  const handleCloseDetailModal = () => {
    setSelectedProduct(null);
  };

  const handleAddFromModal = () => {
    if (selectedProduct) {
      onAddToCart(selectedProduct, 'product', modalQuantity);
      setSelectedProduct(null);
    }
  };

  return (
    <div id="tienda-tab-container" className="space-y-10 pb-12 font-sans text-slate-800">
      
      {/* 1. Header Hero Panel */}
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-10">
        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] font-display block mb-1">
          E-COMMERCE WWW.TECHYULS.COM
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight font-display leading-[1.1]">
          LICENCIAS, CUENTAS Y COMPONENTES
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
          Adquiere activaciones definitivas de software, cuentas profesionales como Canva Pro y streaming, o componentes de almacenamiento ultrarrápido para potenciar tus equipos con la mayor garantía.
        </p>
      </section>

      {/* Super Category Division Selector (Hardware vs Software segregation) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Button 1: Todos */}
          <button
            onClick={() => {
              setActiveSuperCategory('todos');
              setSelectedCategory('todos');
            }}
            className={`flex flex-col items-center justify-center p-5 border text-center relative transition-all duration-200 cursor-pointer ${
              activeSuperCategory === 'todos'
                ? 'bg-slate-900 border-slate-950 text-white shadow-lg -translate-y-0.5'
                : 'bg-white text-slate-500 border-gray-150 hover:border-gray-300 hover:text-slate-950'
            }`}
          >
            <Store className={`w-6 h-6 mb-1.5 shrink-0 ${activeSuperCategory === 'todos' ? 'text-blue-400' : 'text-gray-400'}`} />
            <span className="text-[11px] font-extrabold uppercase tracking-widest font-display">TODA LA TIENDA</span>
            <span className="text-[9px] mt-1 font-mono text-gray-400 font-bold uppercase">Todo el Catálogo ({products.length} ítems)</span>
            {activeSuperCategory === 'todos' && (
              <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-600" />
            )}
          </button>

          {/* Button 2: Software */}
          <button
            onClick={() => {
              setActiveSuperCategory('software');
              setSelectedCategory('todos');
            }}
            className={`flex flex-col items-center justify-center p-5 border text-center relative transition-all duration-200 cursor-pointer ${
              activeSuperCategory === 'software'
                ? 'bg-blue-950 border-blue-900 text-white shadow-lg -translate-y-0.5'
                : 'bg-white text-slate-500 border-gray-150 hover:border-gray-300 hover:text-slate-950'
            }`}
          >
            <Laptop className={`w-6 h-6 mb-1.5 shrink-0 ${activeSuperCategory === 'software' ? 'text-emerald-400' : 'text-gray-400'}`} />
            <span className="text-[11px] font-extrabold uppercase tracking-widest font-display">SOFTWARE ORIGINAL</span>
            <span className="text-[9px] mt-1 font-mono text-gray-400 font-bold uppercase">Licencias + Cuentas ({products.filter(p => ['licencias', 'cuentas', 'combos'].includes(p.category)).length} ítems)</span>
            {activeSuperCategory === 'software' && (
              <span className="absolute bottom-0 left-0 w-full h-1 bg-emerald-500" />
            )}
          </button>

          {/* Button 3: Hardware */}
          <button
            onClick={() => {
              setActiveSuperCategory('hardware');
              setSelectedCategory('todos');
            }}
            className={`flex flex-col items-center justify-center p-5 border text-center relative transition-all duration-200 cursor-pointer ${
              activeSuperCategory === 'hardware'
                ? 'bg-indigo-950 border-indigo-900 text-white shadow-lg -translate-y-0.5'
                : 'bg-white text-slate-500 border-gray-150 hover:border-gray-300 hover:text-slate-950'
            }`}
          >
            <Cpu className={`w-6 h-6 mb-1.5 shrink-0 ${activeSuperCategory === 'hardware' ? 'text-yellow-400' : 'text-gray-400'}`} />
            <span className="text-[11px] font-extrabold uppercase tracking-widest font-display">COMPONENTES Y HARDWARE</span>
            <span className="text-[9px] mt-1 font-mono text-gray-400 font-bold uppercase">Discos SSD + Accesorios ({products.filter(p => ['almacenamiento', 'accesorios'].includes(p.category)).length} ítems)</span>
            {activeSuperCategory === 'hardware' && (
              <span className="absolute bottom-0 left-0 w-full h-1 bg-yellow-400" />
            )}
          </button>
        </div>
      </section>

      {/* 2. Filters & Search Controls Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-50 border border-gray-100 p-5 rounded-none flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Filter Pills (Dynamically calculated based on Super Category selection) */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {subCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-none text-[10px] font-bold cursor-pointer transition-colors font-mono tracking-wider ${
                  selectedCategory === cat.id
                    ? 'bg-black text-white'
                    : 'bg-white text-gray-500 hover:text-black border border-gray-150 hover:border-gray-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input bar */}
          <div className="relative w-full md:w-80">
            <input
              id="search-products-field"
              type="text"
              placeholder="BUSCAR COMPONENTE / LICENCIA..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-[11px] uppercase tracking-wider bg-white rounded-none pl-10 pr-4 py-3 border border-gray-200 focus:outline-none focus:border-black font-semibold text-slate-950 placeholder-gray-400"
            />
            <Search size={14} className="text-gray-400 absolute left-3.5 top-3.5" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
              >
                <X size={14} />
              </button>
            )}
          </div>

        </div>
      </section>

      {/* 3. Products List Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 border border-gray-100 rounded-none">
            <p className="font-bold text-gray-400 text-sm tracking-wider uppercase font-display">No se encontraron productos</p>
            <p className="text-xs text-gray-400 mt-1">Prueba cambiando los filtros o buscando otro término.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('todos');
              }}
              className="mt-4 px-5 py-2.5 bg-black hover:bg-slate-800 text-white rounded-none text-[10px] font-bold uppercase tracking-widest cursor-pointer"
            >
              Restaurar Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((p) => {
              const inStock = p.stock > 0;
              const hasDiscount = p.originalPrice && p.originalPrice > p.price;
              const discount = hasDiscount ? Math.round(((p.originalPrice! - p.price) / p.originalPrice!) * 100) : 0;
              
              return (
                <div 
                  key={p.id} 
                  className="group bg-white rounded-none border border-gray-100 overflow-hidden flex flex-col justify-between hover:border-gray-300 transition-colors duration-200"
                >
                  <div className="relative bg-gray-50 aspect-[4/3] flex items-center justify-center overflow-hidden">
                    {/* Visual image */}
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale-25 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 cursor-pointer"
                      onClick={() => handleOpenDetailModal(p)}
                    />
                    {hasDiscount && (
                      <span className="absolute top-3 left-3 bg-red-600 text-white text-[9px] font-black tracking-widest uppercase py-1 px-2.5">
                        -{discount}% DE DESCUENTO
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 bg-black text-white text-[9px] font-bold tracking-widest uppercase py-1 px-2.5">
                      {p.category === 'licencias' || p.category === 'combos' ? '🔐 LICENCIA' : p.category === 'cuentas' ? '💎 CUENTA PRO' : '🔌 HARDWARE'}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1">
                      {/* Rating details */}
                      <div className="flex items-center gap-1.5 mb-1">
                        <div className="flex text-amber-500">
                          <Star size={11} fill="currentColor" />
                        </div>
                        <span className="text-[9px] font-bold text-gray-500 font-mono">{p.rating} / 5</span>
                        <span className="text-gray-200">|</span>
                        <span className={`text-[9px] font-black uppercase tracking-wider ${p.stock < 15 ? 'text-red-500' : 'text-emerald-600'}`}>
                          {p.stock < 15 ? `Últimas ${p.stock} unids!` : 'En Stock ✅'}
                        </span>
                      </div>

                      <h3 
                        onClick={() => handleOpenDetailModal(p)}
                        className="font-extrabold text-sm text-slate-950 hover:text-blue-600 transition-colors line-clamp-1 block cursor-pointer leading-tight font-display uppercase tracking-tight"
                      >
                        {p.name}
                      </h3>
                      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                        {p.description}
                      </p>
                    </div>

                    <div>
                      {/* Price view */}
                      <div className="flex items-baseline gap-2 pb-4">
                        <span className="text-lg font-black text-slate-950 font-display">{formatPrice(p.price)}</span>
                        {hasDiscount && (
                          <span className="text-xs text-gray-400 line-through font-mono">{formatPrice(p.originalPrice!)}</span>
                        )}
                      </div>

                      <div className="grid grid-cols-5 gap-1.5">
                        <button
                          id={`detail-trigger-${p.id}`}
                          onClick={() => handleOpenDetailModal(p)}
                          className="col-span-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-slate-950 font-bold text-[9px] uppercase tracking-widest py-3 rounded-none transition-colors cursor-pointer text-center"
                        >
                          Detalle
                        </button>
                        <button
                          id={`p-cart-add-${p.id}`}
                          onClick={() => onAddToCart(p, 'product')}
                          className="col-span-3 bg-black hover:bg-blue-600 text-white font-bold text-[9px] uppercase tracking-widest py-3 rounded-none transition-colors cursor-pointer flex items-center justify-center gap-1"
                        >
                          Llevar 🛒
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. Product Details Dynamic Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs font-sans">
          <div className="bg-white rounded-none overflow-hidden shadow-2xl max-w-2xl w-full border border-gray-200 animate-in fade-in zoom-in-95 duration-150 flex flex-col md:flex-row max-h-[90vh] md:max-h-none text-slate-800">
            
            {/* Left Image visual column */}
            <div className="md:w-1/2 relative bg-gray-100 shrink-0">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                referrerPolicy="no-referrer"
                className="w-full h-48 md:h-full object-cover"
              />
              <button
                onClick={handleCloseDetailModal}
                className="absolute top-4 left-4 p-1.5 bg-black text-white hover:bg-gray-900 rounded-none transition-colors md:hidden"
              >
                <X size={16} />
              </button>
            </div>

            {/* Right details content column */}
            <div className="p-6 md:w-1/2 flex flex-col justify-between overflow-y-auto">
              
              {/* Close header desktop */}
              <div className="hidden md:flex justify-end mb-2">
                <button
                  onClick={handleCloseDetailModal}
                  className="p-1.5 hover:bg-gray-50 border border-transparent hover:border-gray-200 text-gray-400 hover:text-black transition-colors cursor-pointer rounded-none"
                >
                  <X size={16} />
                </button>
              </div>

              <div>
                <span className="text-[9px] font-extrabold uppercase tracking-widest bg-blue-50 text-blue-600 px-2.5 py-1 rounded-none border border-blue-100">
                  {selectedProduct.category === 'licencias' ? 'Licencia Permanente' : selectedProduct.category === 'cuentas' ? 'Suscripción / Cuenta Premium' : 'Componente Físico'}
                </span>
                
                <h3 className="text-xl font-black text-slate-950 mt-3 block leading-snug uppercase tracking-tight font-display">
                  {selectedProduct.name}
                </h3>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-amber-500">
                    <Star size={11} fill="currentColor" />
                    <Star size={11} fill="currentColor" />
                    <Star size={11} fill="currentColor" />
                    <Star size={11} fill="currentColor" />
                    <Star size={11} fill="currentColor" />
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold font-mono">({selectedProduct.rating} reviews)</span>
                </div>

                <p className="text-xs text-gray-500 mt-3 leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Specific bullets specifications list */}
                {selectedProduct.details && (
                  <div className="mt-4 space-y-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Especificaciones del producto:</span>
                    <ul className="space-y-1.5 max-h-[110px] overflow-y-auto pr-1">
                      {selectedProduct.details.map((detail, index) => (
                        <li key={index} className="text-xs text-slate-600 flex items-start gap-1.5">
                          <CheckCircle2 size={13} className="text-blue-600 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

               {/* Price and Cart modifiers */}
              <div className="pt-4 border-t border-gray-150 mt-6 space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider font-mono">Precio en {currencyConfig.name}</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-slate-950 font-display">{formatPrice(selectedProduct.price)}</span>
                    {selectedProduct.originalPrice && (
                      <span className="text-xs text-gray-400 line-through font-mono">{formatPrice(selectedProduct.originalPrice)}</span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  {/* Quantity selector */}
                  <div className="flex items-center border border-gray-200 rounded-none p-1 bg-gray-50">
                    <button
                      onClick={() => setModalQuantity(Math.max(1, modalQuantity - 1))}
                      className="px-2.5 py-1 hover:bg-white text-slate-800 font-bold text-xs"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-bold font-mono text-black">{modalQuantity}</span>
                    <button
                      onClick={() => setModalQuantity(modalQuantity + 1)}
                      className="px-2.5 py-1 hover:bg-white text-slate-800 font-bold text-xs"
                    >
                      +
                    </button>
                  </div>

                  <button
                    id="confirm-modal-add"
                    onClick={handleAddFromModal}
                    className="flex-1 bg-black hover:bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest py-3 rounded-none transition-colors cursor-pointer text-center"
                  >
                    Agregar al carrito 🛒
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
