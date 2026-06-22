import React, { useState } from 'react';
import { Menu, X, ShoppingCart, Headphones, Check, Laptop, Shield, Settings, Globe, ShoppingBag } from 'lucide-react';
import { LogoTechYuls } from './LogoTechYuls';
import { TabName, CartItem, CurrencyCode, CURRENCIES } from '../types';

interface NavbarProps {
  currentTab: TabName;
  setCurrentTab: (tab: TabName) => void;
  cart: CartItem[];
  setIsCartOpen: (open: boolean) => void;
  logoText?: string;
  selectedCurrency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  cart,
  setIsCartOpen,
  logoText = 'TechYuls',
  selectedCurrency,
  onCurrencyChange
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

  const activeCurrencyObj = CURRENCIES.find(c => c.code === selectedCurrency) || CURRENCIES[0];

  // Total quantity of items in the unified cart
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const menuItems: { name: TabName; label: string }[] = [
    { name: 'inicio', label: 'Inicio' },
    { name: 'nosotros', label: 'Nosotros' },
    { name: 'servicios', label: 'Servicios' },
    { name: 'tienda', label: 'Tienda' },
    { name: 'curso', label: 'Cursos' },
    { name: 'contacto', label: 'Contacto' },
  ];

  const handleNavClick = (tab: TabName) => {
    setCurrentTab(tab);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getBrandDisplay = () => {
    if (logoText.toLowerCase().includes('techyuls')) {
      return (
        <span className="text-2xl font-black tracking-tighter uppercase text-slate-900 font-display">
          Tech<span className="text-blue-600">Yuls</span>
        </span>
      );
    }
    return (
      <span className="text-xl font-black tracking-tighter uppercase text-slate-900 font-display">
        {logoText}
      </span>
    );
  };


  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Title */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none group"
            onClick={() => handleNavClick('inicio')}
          >
            <LogoTechYuls size={40} variant="color" className="transform group-hover:scale-105 transition-all duration-300 shadow-md rounded-xl" />
            <div className="flex flex-col">
              {getBrandDisplay()}
              <span className="text-[9px] text-gray-400 font-mono tracking-[0.2em] -mt-1 font-bold uppercase">
                Expertos en Rendimiento
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6">
            {menuItems.map((item) => {
              const isTienda = item.name === 'tienda';
              if (isTienda) {
                return (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item.name)}
                    className={`text-xs font-extrabold tracking-widest uppercase transition-all duration-200 cursor-pointer px-4 py-1.5 rounded-full flex items-center gap-1.5 border ${
                      currentTab === 'tienda'
                        ? 'bg-blue-600 border-blue-600 text-white shadow-md ring-2 ring-blue-500/35'
                        : 'bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200 shadow-sm animate-pulse hover:animate-none'
                    }`}
                  >
                    <ShoppingBag size={13} className="shrink-0" />
                    <span>{item.label}</span>
                    <span className="text-[8px] bg-rose-600 text-white font-black px-1.5 py-0.5 rounded-full leading-none animate-bounce">HOT</span>
                  </button>
                );
              }
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.name)}
                  className={`text-xs font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer py-2 border-b-2 hover:text-black ${
                    currentTab === item.name
                      ? 'text-blue-600 border-blue-600'
                      : 'text-gray-400 border-transparent hover:border-gray-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons Panel */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            
            {/* Country & Currency Selector with Flags */}
            <div className="relative">
              <button
                onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
                className="flex items-center justify-center bg-gray-50 hover:bg-gray-100 active:bg-gray-200 border border-gray-200 w-9 h-9 transition-all text-base rounded-sm shadow-2xs cursor-pointer focus:outline-none"
                title={`Cambiar moneda (Actual: ${activeCurrencyObj.name})`}
              >
                <span className="text-xl leading-none select-none">{activeCurrencyObj.flag}</span>
              </button>

              {isCurrencyOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsCurrencyOpen(false)} />
                  <div className="absolute right-0 mt-2 bg-white border border-gray-200 shadow-xl py-1.5 z-50 w-44 rounded-sm font-sans divide-y divide-gray-50">
                    <div className="px-3 py-1.5 text-[8.5px] uppercase font-mono tracking-widest font-extrabold text-gray-400">
                      Moneda de la Tienda
                    </div>
                    {CURRENCIES.map((cur) => (
                      <button
                        key={cur.code}
                        onClick={() => {
                          onCurrencyChange(cur.code);
                          setIsCurrencyOpen(false);
                        }}
                        className={`w-full flex items-center justify-between text-left px-3 py-2 text-xs hover:bg-gray-50 transition-colors font-bold ${
                          selectedCurrency === cur.code ? 'text-blue-600 bg-blue-50/20' : 'text-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-sm leading-none">{cur.flag}</span>
                          <span className="font-mono">{cur.code} ({cur.symbol})</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Unified Cart Toggle Button */}
            <button
              id="navbar-cart-toggle"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-sm text-gray-700 hover:text-blue-600 transition-all cursor-pointer hover:bg-gray-50 border border-gray-100"
              title="Abrir carrito de compras"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-blue-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center border border-white shadow-sm font-mono">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Support Quick Contact Button */}
            <button
              id="navbar-support-fast"
              onClick={() => handleNavClick('contacto')}
              className="hidden lg:flex items-center gap-1.5 bg-black hover:bg-blue-600 text-white font-bold text-xs uppercase px-5 py-2.5 rounded-none tracking-wider transition-colors duration-150 cursor-pointer"
            >
              <Headphones size={13} />
              Soporte Rápido
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 border border-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu Overlays */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-5 space-y-1 shadow-lg font-sans">
          {menuItems.map((item) => {
            const isTienda = item.name === 'tienda';
            return (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.name)}
                className={`w-full text-left px-4 py-3 rounded-none text-xs font-bold uppercase tracking-widest flex items-center justify-between transition-colors ${
                  currentTab === item.name
                    ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600 pl-3'
                    : isTienda
                    ? 'bg-rose-50/70 text-rose-700 hover:bg-rose-100 border-l-4 border-rose-500 pl-3 animate-pulse'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-black border-l-4 border-transparent'
                }`}
              >
                <span className="flex items-center gap-1.5 font-extrabold">
                  {isTienda && <ShoppingBag size={14} className="shrink-0" />} {item.label}
                  {isTienda && (
                    <span className="text-[8px] bg-rose-600 text-white font-black px-1.5 py-0.5 rounded-full leading-none">HOT</span>
                  )}
                </span>
                {currentTab === item.name && <Check size={14} className="text-blue-600" />}
              </button>
            );
          })}
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsCartOpen(true);
              }}
              className="w-full text-center bg-gray-50 border border-gray-200 text-slate-800 text-xs font-bold uppercase tracking-widest py-3 rounded-none flex items-center justify-center gap-2"
            >
              <ShoppingCart size={14} /> Ver Carrito ({cartCount} prod.)
            </button>
            <button
              onClick={() => handleNavClick('contacto')}
              className="w-full text-center bg-black hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-widest py-3 rounded-none flex items-center justify-center gap-2"
            >
              <Headphones size={14} /> Central de Soporte
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
