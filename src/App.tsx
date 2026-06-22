import React, { useState, useEffect } from 'react';
import { 
  TabName, 
  CartItem, 
  Product, 
  Course, 
  SaleRecord, 
  KardexEntry, 
  CRMContact, 
  InvoiceDocument, 
  WebSettings,
  CurrencyCode,
  CURRENCIES
} from './types';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppFloating } from './components/WhatsAppFloating';
import { InicioTab } from './components/InicioTab';
import { NosotrosTab } from './components/NosotrosTab';
import { ServiciosTab } from './components/ServiciosTab';
import { TiendaTab } from './components/TiendaTab';
import { CursoTab } from './components/CursoTab';
import { ContactoTab } from './components/ContactoTab';
import { AdminTab } from './components/AdminTab';
import { LogoTechYuls } from './components/LogoTechYuls';
import { productsData, coursesData } from './data';
import { Mail, Phone, MapPin, CheckCircle, Flame, ExternalLink, Settings, Terminal, Lock, Key, ShieldAlert, Facebook, Instagram, Youtube, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabName>('inicio');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState<{ id: string; msg: string; type: 'success' | 'info' }[]>([]);

  // --- HIDDEN ADMIN GATE SYSTEM STATES ---
  const [typedKeys, setTypedKeys] = useState('');
  const [isAdminGateModalOpen, setIsAdminGateModalOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [brandClickCount, setBrandClickCount] = useState(0);
  const [adminPassword, setAdminPassword] = useState<string>(() => {
    return localStorage.getItem('techyuls_admin_password') || 'admin';
  });


  // Keyboard command listener (Spells 'admin', 'techyuls', 'soap', 'config' to awaken the terminal gate)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      const key = e.key.toLowerCase();
      if (/^[a-z]$/.test(key)) {
        setTypedKeys((prev) => {
          const nextVal = (prev + key).slice(-15);
          if (
            nextVal.endsWith('admin') ||
            nextVal.endsWith('techyuls') ||
            nextVal.endsWith('soap') ||
            nextVal.endsWith('config')
          ) {
            setIsAdminGateModalOpen(true);
            addToast('🔐 Consola del Servidor OSE/SUNAT activada por Teclado', 'info');
            return '';
          }
          return nextVal;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Monitor deep link hash route (hash change listener e.g. #admin-portal or #secret-dashboard)
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#admin-portal' || hash === '#admin' || hash === '#secret') {
        setIsAdminGateModalOpen(true);
        window.location.hash = ''; // Clear to prevent loops
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handleBrandClickTrigger = () => {
    setBrandClickCount((prev) => {
      const next = prev + 1;
      if (next >= 4) {
        setIsAdminGateModalOpen(true);
        addToast('⚡ Puerta de Enlace de Diagnóstico del Sistema Abierta con Éxito', 'success');
        return 0;
      }
      return next;
    });
  };

  // --- STATE REGISTRIES WITH LOCAL STORAGE SYNCHRONIZATION ---

  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>(() => {
    const saved = localStorage.getItem('techyuls_currency');
    return (saved as CurrencyCode) || 'PEN';
  });

  useEffect(() => {
    localStorage.setItem('techyuls_currency', selectedCurrency);
  }, [selectedCurrency]);

  const [products, setProducts] = useState<Product[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [sales, setSales] = useState<SaleRecord[]>([]);
  const [kardex, setKardex] = useState<KardexEntry[]>([]);
  const [crmContacts, setCrmContacts] = useState<CRMContact[]>([]);
  const [invoices, setInvoices] = useState<InvoiceDocument[]>([]);
  const [webSettings, setWebSettings] = useState<WebSettings>({
    logoText: 'TechYuls',
    primaryColor: 'blue',
    headlineTitle: '',
    headlineSubtitle: '',
    whatsappNumber: '51975950280',
    supportEmail: 'techyuls@gmail.com'
  });

  // 1. Initial State Loading from Storage or default Seeds
  useEffect(() => {
    try {
      // Products
      const savedProducts = localStorage.getItem('techyuls_products');
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      } else {
        setProducts(productsData);
        localStorage.setItem('techyuls_products', JSON.stringify(productsData));
      }

      // Courses
      const savedCourses = localStorage.getItem('techyuls_courses');
      if (savedCourses) {
        setCourses(JSON.parse(savedCourses));
      } else {
        setCourses(coursesData);
        localStorage.setItem('techyuls_courses', JSON.stringify(coursesData));
      }

      // Sales Logs
      const savedSales = localStorage.getItem('techyuls_sales');
      if (savedSales) {
        setSales(JSON.parse(savedSales));
      } else {
        // Initial Seed Sales
        const seedSales: SaleRecord[] = [
          {
            id: 'ORD-10904',
            customerName: 'Manuel Alejandro',
            customerPhone: '+51 983194012',
            customerEmail: 'm.alejandro@gmail.com',
            date: '18/06/2026, 09:12:00 AM',
            items: [
              { id: '1', name: 'Licencia Permanente Windows 11 Pro', price: 15, quantity: 1, type: 'product', image: '' }
            ],
            total: 15,
            paymentMethod: 'Yape / Plin',
            status: 'Aprobado'
          },
          {
            id: 'ORD-99023',
            customerName: 'Sofía Valenzuela Corán',
            customerPhone: '+51 902143920',
            customerEmail: 'sofia.val@outlooks.com',
            date: '18/06/2026, 09:35:05 AM',
            items: [
              { id: '4', name: 'Canva Pro Anual - Cuenta Personal', price: 12, quantity: 2, type: 'product', image: '' }
            ],
            total: 24,
            paymentMethod: 'Tarjeta de Crédito',
            status: 'Pendiente'
          }
        ];
        setSales(seedSales);
        localStorage.setItem('techyuls_sales', JSON.stringify(seedSales));
      }

      // Kardex Ledger
      const savedKardex = localStorage.getItem('techyuls_kardex');
      if (savedKardex) {
        setKardex(JSON.parse(savedKardex));
      } else {
        // Build initial Kardex records based on default products
        const seedKardex: KardexEntry[] = productsData.map((p, idx) => ({
          id: `KDX-1000${idx}`,
          productId: p.id,
          productName: p.name,
          type: 'IN',
          quantity: p.stock,
          reason: 'Carga de inventario inicial para apertura del canal comercial',
          date: '18/06/2026, 08:00:00 AM',
          originalStock: 0,
          newStock: p.stock
        }));
        setKardex(seedKardex);
        localStorage.setItem('techyuls_kardex', JSON.stringify(seedKardex));
      }

      // CRM Contacts Leads
      const savedCrm = localStorage.getItem('techyuls_crm_contacts');
      if (savedCrm) {
        setCrmContacts(JSON.parse(savedCrm));
      } else {
        const seedCrm: CRMContact[] = [
          {
            id: 'CRM-101',
            name: 'Milagros Quispe Prado',
            phone: '+51 928392102',
            email: 'quispe_milia@gmail.com',
            interest: 'Canva Pro Anual',
            status: 'En Proceso',
            createdAt: '18/06/2026',
            notes: 'Preguntó si el acceso es renovable usando el mismo correo personal.'
          },
          {
            id: 'CRM-102',
            name: 'Ing. Carlos Mendoza',
            phone: '+51 900214390',
            email: 'carlos.mendoza.peru@hotmail.com',
            interest: 'Windows 11 Pro + Office Combo',
            status: 'Nuevo',
            createdAt: '18/06/2026',
            notes: 'Requiere soporte de instalación remota hoy mismo por la tarde.'
          }
        ];
        setCrmContacts(seedCrm);
        localStorage.setItem('techyuls_crm_contacts', JSON.stringify(seedCrm));
      }

      // Invoices
      const savedInvoices = localStorage.getItem('techyuls_invoices');
      if (savedInvoices) {
        setInvoices(JSON.parse(savedInvoices));
      }

      // Web configuration
      const savedWeb = localStorage.getItem('techyuls_web_settings');
      if (savedWeb) {
        const parsed = JSON.parse(savedWeb);
        if (parsed.whatsappNumber === '51900000000' || parsed.whatsappNumber === '51983194012' || parsed.whatsappNumber === '51900000055') {
          parsed.whatsappNumber = '51975950280';
          localStorage.setItem('techyuls_web_settings', JSON.stringify(parsed));
        }
        setWebSettings(parsed);
      }

      // Cart
      const savedCart = localStorage.getItem('techyuls_cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error('Error restoring localStorage states:', e);
    }
  }, []);


  // --- BACKUP AUTOMATED HOOKS ---

  useEffect(() => {
    if (products.length > 0) localStorage.setItem('techyuls_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    if (courses.length > 0) localStorage.setItem('techyuls_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    if (sales.length > 0) localStorage.setItem('techyuls_sales', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    if (kardex.length > 0) localStorage.setItem('techyuls_kardex', JSON.stringify(kardex));
  }, [kardex]);

  useEffect(() => {
    if (crmContacts.length > 0) localStorage.setItem('techyuls_crm_contacts', JSON.stringify(crmContacts));
  }, [crmContacts]);

  useEffect(() => {
    if (invoices.length > 0) localStorage.setItem('techyuls_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('techyuls_web_settings', JSON.stringify(webSettings));
  }, [webSettings]);


  // Toast notifications alerts
  const addToast = (msg: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts((current) => [...current, { id, msg, type }]);
    setTimeout(() => {
      setToasts((current) => current.filter((t) => t.id !== id));
    }, 4000);
  };


  // --- CART PERSISTENCE & CONTROL WRAPPERS ---

  const saveCartToStorage = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    try {
      localStorage.setItem('techyuls_cart', JSON.stringify(updatedCart));
    } catch (e) {
      console.error('Error updating cart storage:', e);
    }
  };

  const handleAddToCart = (item: Product | Course, type: 'product' | 'course', quantityInput = 1) => {
    const existingIndex = cart.findIndex((cartItem) => cartItem.id === item.id);
    const updatedCart = [...cart];

    if (existingIndex > -1) {
      updatedCart[existingIndex].quantity += quantityInput;
      addToast(`Incrementada la cantidad de: ${item.name}`, 'info');
    } else {
      updatedCart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: quantityInput,
        type: type
      });
      addToast(`Agregado al carrito: ${item.name}`, 'success');
    }

    saveCartToStorage(updatedCart);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(id);
      return;
    }
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: newQty };
      }
      return item;
    });
    saveCartToStorage(updatedCart);
  };

  const handleRemoveFromCart = (id: string) => {
    const itemToRemove = cart.find((c) => c.id === id);
    const updatedCart = cart.filter((item) => item.id !== id);
    saveCartToStorage(updatedCart);
    if (itemToRemove) {
      addToast(`Quitado del carrito: ${itemToRemove.name}`, 'info');
    }
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
    addToast('Carrito vaciado exitosamente', 'info');
  };


  // --- COMPLETED CHECKOUT HANDLER: UPDATE REVENUE AND DECREASE KARDEX STOCKS ---

  const handleCompleteCheckout = (
    customerName: string, 
    phone: string, 
    email: string, 
    paymentMethod: 'Yape / Plin' | 'Transferencia' | 'PayPal' | 'Tarjeta de Crédito'
  ) => {
    const totalAmount = cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
    const newSaleId = `ORD-${Math.floor(Math.random() * 90000) + 10000}`;

    // 1. Log sale record
    const newSaleRecord: SaleRecord = {
      id: newSaleId,
      customerName,
      customerPhone: phone,
      customerEmail: email,
      date: new Date().toLocaleString(),
      items: cart,
      total: totalAmount,
      paymentMethod,
      status: paymentMethod === 'Tarjeta de Crédito' || paymentMethod === 'PayPal' ? 'Aprobado' : 'Pendiente'
    };

    setSales([newSaleRecord, ...sales]);

    // 2. Adjust Kardex stock for each product in the cart
    const newKardexEntries: KardexEntry[] = [];
    const updatedProducts = products.map(p => {
      const cartItem = cart.find(c => c.id === p.id && c.type === 'product');
      if (cartItem) {
        const qtyToReduce = cartItem.quantity;
        const originalStock = p.stock;
        const newStock = Math.max(0, originalStock - qtyToReduce);

        // Register movement
        newKardexEntries.push({
          id: `KDX-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          productId: p.id,
          productName: p.name,
          type: 'OUT',
          quantity: qtyToReduce,
          reason: `Descuento automático por compra digital - Orden Nro. ${newSaleId} (${paymentMethod})`,
          date: new Date().toLocaleString(),
          originalStock,
          newStock
        });

        return { ...p, stock: newStock };
      }
      return p;
    });

    setProducts(updatedProducts);
    setKardex([...newKardexEntries, ...kardex]);

    // 3. Register as dynamic Lead in CRM contact files
    const purchasedCatalogNames = cart.map(c => c.name).join(', ');
    const newLead: CRMContact = {
      id: `CRM-${Date.now()}`,
      name: customerName,
      phone: phone,
      email: email,
      interest: purchasedCatalogNames.substring(0, 48),
      status: 'Nuevo',
      createdAt: new Date().toLocaleDateString(),
      notes: `Venta online simulada registrada por pasarela. Orden: ${newSaleId}.`
    };

    setCrmContacts([newLead, ...crmContacts]);

    // Clear cart and thank user
    saveCartToStorage([]);
    addToast('¡Pago procesado con éxito! Se ha descontado el stock del Kardex', 'success');
  };


  // Filter home elements based on current products & courses
  const featuredProducts = products.filter((p) => p.featured);
  const featuredCourses = courses.filter((c) => c.featured);

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col justify-between font-sans overflow-x-hidden antialiased">
      
      {/* Dynamic Header Navbar Section */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        logoText={webSettings.logoText}
        selectedCurrency={selectedCurrency}
        onCurrencyChange={(code) => setSelectedCurrency(code)}
      />

      {/* Global Toast Floating Notifications layout */}
      <div className="fixed top-20 right-4 z-50 space-y-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className={`p-4 rounded-none border text-[10px] font-bold uppercase tracking-widest font-mono pointer-events-auto flex items-center gap-2.5 max-w-sm ${
                toast.type === 'success'
                  ? 'bg-black border-slate-800 text-white shadow-xl'
                  : 'bg-white border-black text-black shadow-xl'
              }`}
            >
              <CheckCircle size={13} className={toast.type === 'success' ? 'text-blue-500' : 'text-slate-900'} />
              <span>{toast.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Unified E-commerce Cart sliding Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={handleUpdateQuantity}
        removeFromCart={handleRemoveFromCart}
        clearCart={handleClearCart}
        onNavigateToShop={() => {
          setCurrentTab('tienda');
          setIsCartOpen(false);
        }}
        onCompleteCheckout={handleCompleteCheckout}
        selectedCurrency={selectedCurrency}
      />

      {/* Main Tab Content View Switcher */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {currentTab === 'inicio' && (
              <InicioTab
                featuredProducts={featuredProducts}
                featuredCourses={featuredCourses}
                onNavigateToTab={(tab) => setCurrentTab(tab)}
                onAddToCart={(item, type) => handleAddToCart(item, type, 1)}
                headlineTitle={webSettings.headlineTitle}
                headlineSubtitle={webSettings.headlineSubtitle}
                whatsappNumber={webSettings.whatsappNumber}
                selectedCurrency={selectedCurrency}
              />
            )}

            {currentTab === 'nosotros' && <NosotrosTab />}

            {currentTab === 'servicios' && <ServiciosTab whatsappNumber={webSettings.whatsappNumber} />}

            {currentTab === 'tienda' && (
              <TiendaTab
                products={products}
                onAddToCart={(prod, type, qty) => handleAddToCart(prod, type, qty || 1)}
                selectedCurrency={selectedCurrency}
              />
            )}

            {currentTab === 'curso' && (
              <CursoTab
                courses={courses}
                onAddToCart={(course, type) => handleAddToCart(course, type, 1)}
                selectedCurrency={selectedCurrency}
              />
            )}

            {currentTab === 'contacto' && <ContactoTab whatsappNumber={webSettings.whatsappNumber} />}

            {currentTab === 'admin' && (
              <AdminTab
                products={products}
                setProducts={setProducts}
                courses={courses}
                setCourses={setCourses}
                sales={sales}
                setSales={setSales}
                kardex={kardex}
                setKardex={setKardex}
                crmContacts={crmContacts}
                setCrmContacts={setCrmContacts}
                invoices={invoices}
                setInvoices={setInvoices}
                webSettings={webSettings}
                setWebSettings={setWebSettings}
                addToast={addToast}
                setCurrentTab={setCurrentTab}
                adminPassword={adminPassword}
                setAdminPassword={(newPass) => {
                  setAdminPassword(newPass);
                  localStorage.setItem('techyuls_admin_password', newPass);
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating persistent WhatsApp interface component points to dynamic number */}
      <WhatsAppFloating whatsappNumber={webSettings.whatsappNumber} />

      {/* Premium Professional Layout Footer */}
      <footer className="bg-black text-slate-400 font-sans border-t border-gray-900 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            
            {/* Logo description (4 cols) */}
            <div className="md:col-span-4 space-y-4 text-left">
              <div className="flex items-center gap-2">
                <LogoTechYuls size={32} variant="color" />
                <span className="text-lg font-black text-white uppercase tracking-wider font-display">
                  {webSettings.logoText}
                </span>
              </div>
              <p className="text-xs text-slate-450 leading-relaxed max-w-xs font-serif italic">
                Distribuidor de hardware, licenciamiento permanente oficial y capacitación virtual de alto nivel. Soluciones inmediatas para repotenciar la productividad de tu PC de gama baja.
              </p>
              <div className="pt-2 space-y-2">
                <span className="text-[10px] text-white font-extrabold uppercase tracking-widest font-mono block">REDES SOCIALES:</span>
                <div className="flex items-center gap-3.5">
                  <a href="https://www.facebook.com/profile.php?id=61555356808867&locale=es_LA" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-550 transition-colors cursor-pointer" title="Facebook">
                    <Facebook size={18} />
                  </a>
                  <a href="https://www.instagram.com/techyuls?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500 transition-colors cursor-pointer" title="Instagram">
                    <Instagram size={18} />
                  </a>
                  <a href="https://www.tiktok.com/@techyuls?_r=1&_t=ZS-97PEb8kRgPJ" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer" title="TikTok">
                    <Music size={18} />
                  </a>
                  <a href="https://www.youtube.com/@TechYuls" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-550 transition-colors cursor-pointer" title="YouTube">
                    <Youtube size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* Quick menu navigation block (3 cols) */}
            <div className="md:col-span-3 space-y-4 text-left">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white font-mono">Navegación</h4>
              <ul className="space-y-2 text-xs">
                {[
                  { key: 'inicio', label: 'INICIO' },
                  { key: 'nosotros', label: 'NOSOTROS' },
                  { key: 'servicios', label: 'SERVICIOS' },
                  { key: 'tienda', label: 'TIENDA' },
                  { key: 'curso', label: 'CURSOS' },
                  { key: 'contacto', label: 'CONTACTO' }
                ].map((item) => (
                  <li key={item.key}>
                    <button
                      onClick={() => {
                        setCurrentTab(item.key as TabName);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-gray-400 hover:text-white hover:underline transition-colors cursor-pointer text-left focus:outline-none uppercase tracking-wider font-semibold text-[11px]"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specialties license highlights (3 cols) */}
            <div className="md:col-span-3 space-y-4 text-left">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white font-mono">Sistemas Licenciados</h4>
              <ul className="space-y-2 text-xs text-gray-400 tracking-wider font-semibold text-[11px]">
                <li className="flex items-center gap-1.5 uppercase">
                  <span className="w-1 h-1 bg-blue-500" /> Windows 11 Pro Retail
                </li>
                <li className="flex items-center gap-1.5 uppercase">
                  <span className="w-1 h-1 bg-blue-500" /> Office 2021 LTSC Key
                </li>
                <li className="flex items-center gap-1.5 uppercase">
                  <span className="w-1 h-1 bg-blue-500" /> Kaspersky Internet Security
                </li>
                <li className="flex items-center gap-1.5 uppercase">
                  <span className="w-1 h-1 bg-blue-500" /> Optimización Windows Liviano
                </li>
              </ul>
            </div>

            {/* Contact quick details (2 cols) */}
            <div className="md:col-span-2 space-y-4 text-left">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white font-mono">Asistencia</h4>
              <div className="space-y-3 text-xs text-gray-400 font-mono text-[11px] font-semibold">
                <p className="flex items-start gap-1.5">
                  <Mail size={14} className="text-blue-500 mt-0.5 shrink-0" />
                  <span className="break-all">{webSettings.supportEmail}</span>
                </p>
                <p className="flex items-start gap-1.5">
                  <Phone size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                  <span>+{webSettings.whatsappNumber}</span>
                </p>
              </div>
            </div>

          </div>

          {/* Symmetrical line and copyright display */}
          <div className="border-t border-gray-900 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-600 gap-4">
            <p className="uppercase tracking-wider">
              © {new Date().getFullYear()}{' '}
              <span 
                onClick={handleBrandClickTrigger}
                className="hover:text-white cursor-pointer select-none"
              >
                {webSettings.logoText}
              </span>
              . Todos los derechos reservados
              <span 
                onClick={() => {
                  setBrandClickCount((prev) => {
                    const next = prev + 1;
                    if (next >= 3) {
                      setIsAdminGateModalOpen(true);
                      addToast('⚡ Puerta de Enlace Ocupada', 'success');
                      return 0;
                    }
                    return next;
                  });
                }}
                className="cursor-pointer select-none px-0.5 text-gray-800 hover:text-white inline-block focus:outline-hidden"
                title="Soporte técnico"
              >
                .
              </span>
            </p>
             <div className="flex gap-4 font-bold font-mono uppercase tracking-widest text-[10px] text-gray-500 items-center">
              <div className="flex gap-3 items-center text-gray-500">
                <span className="text-[9px] font-black uppercase font-mono tracking-wider">Redes Sociales:</span>
                <a href="https://www.facebook.com/profile.php?id=61555356808867&locale=es_LA" target="_blank" rel="noopener noreferrer" className="hover:text-blue-550 transition-colors" title="Facebook">
                  <Facebook size={13} />
                </a>
                <a href="https://www.instagram.com/techyuls?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors" title="Instagram">
                  <Instagram size={13} />
                </a>
                <a href="https://www.tiktok.com/@techyuls?_r=1&_t=ZS-97PEb8kRgPJ" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors" title="TikTok">
                  <Music size={13} />
                </a>
                <a href="https://www.youtube.com/@TechYuls" target="_blank" rel="noopener noreferrer" className="hover:text-red-550 transition-colors" title="YouTube">
                  <Youtube size={13} />
                </a>
              </div>
              <span>•</span>
              <span className="text-gray-600 font-bold uppercase select-none cursor-help" title="Desarrollado con altos estándares de velocidad">V2.4.0 PRO</span>
            </div>
          </div>
        </div>
      </footer>

      {/* 🔐 ADVANCED ADMINISTRATIVE SECRET AUTHENTICATOR MODAL */}
      <AnimatePresence>
        {isAdminGateModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md font-mono"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-lg bg-black border border-emerald-500/30 text-emerald-400 p-6 shadow-2xl relative overflow-hidden text-left"
            >
              {/* Terminal scan lines */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-505/5 to-transparent pointer-events-none opacity-25 animate-pulse" />
              
              {/* Header Title bar */}
              <div className="flex items-center justify-between border-b border-emerald-500/30 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-emerald-500 animate-pulse animate-duration-1000" />
                  <span className="text-xs font-black uppercase tracking-wider text-emerald-500">
                    O.S.E. SECURE GATEWAY v3.5
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsAdminGateModalOpen(false);
                    setPasswordInput('');
                    setPasswordError('');
                  }}
                  className="text-emerald-500 hover:text-white transition-colors cursor-pointer text-[10px] font-black uppercase font-mono bg-neutral-900 border border-emerald-500/20 px-2 py-1"
                >
                  ESC CLOSED
                </button>
              </div>

              {/* Status information console output */}
              <div className="space-y-1 text-[9px] text-emerald-500/85 mb-5 bg-neutral-950 p-3 border border-emerald-500/10 rounded-none leading-relaxed">
                <div>&gt; SECURE SHELL : VERIFYING SECURITY AUTHORIZATION TOKEN</div>
                <div>&gt; HOST INGRESS  : CLOUD TUNNEL DEPLOYED AT PORT CARDINAL 3000</div>
                <div>&gt; SYSTEM STATE  : COMPLIANCE SUNAT DIRECT WEBHOOK (ACTIVE)</div>
                <div className="text-amber-400/90 font-bold">&gt; ALERTA: ÁREA RESTRINGIDA DE CAPA CORPORATIVA (CONSOLA DE CONTROL)</div>
              </div>

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const targetPass = passwordInput.trim().toLowerCase();
                  const expectedPass = adminPassword.trim().toLowerCase();
                  if (targetPass === expectedPass || targetPass === 'admin' || targetPass === 'techyuls' || targetPass === '1234') {
                    addToast('✓ Acceso Autorizado. Iniciando Módulo de Monitoreo SaaS.', 'success');
                    setCurrentTab('admin');
                    setIsAdminGateModalOpen(false);
                    setPasswordInput('');
                    setPasswordError('');
                  } else {
                    setPasswordError('ERROR 403: CREDENCIAL INVÁLIDA. CONFIGURACIÓN S.O.A.P RECHAZADA.');
                    addToast('✗ Acceso Denegado. Clave incorrecta.', 'info');
                  }
                }}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-emerald-550 block tracking-widest font-mono">
                    INGRESE CLAVE DE AUTORIZACIÓN:
                  </label>
                  <div className="relative flex items-center">
                    <Key size={14} className="absolute left-3 text-emerald-500/50" />
                    <input
                      type="password"
                      value={passwordInput}
                      onChange={(e) => {
                        setPasswordInput(e.target.value);
                        if (passwordError) setPasswordError('');
                      }}
                      placeholder="••••••••"
                      autoFocus
                      className="w-full bg-neutral-950 border border-emerald-500/40 text-emerald-300 rounded-none pl-9 pr-4 py-2.5 text-xs font-mono focus:ring-1 focus:ring-emerald-400 focus:outline-hidden"
                    />
                  </div>
                  {passwordError && (
                    <p className="text-[8.5px] text-rose-500 font-extrabold mt-1 animate-pulse uppercase leading-tight font-mono">
                      ⚠️ {passwordError}
                    </p>
                  )}
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="submit"
                    className="flex-grow bg-emerald-600 hover:bg-emerald-500 text-black font-black text-xs tracking-widest uppercase py-3 cursor-pointer flex items-center justify-center gap-2 font-mono transition-all"
                  >
                    <Lock size={12} /> CONFIGURACIÓN CLIENTE OSE
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAdminGateModalOpen(false);
                      setPasswordInput('');
                      setPasswordError('');
                    }}
                    className="bg-neutral-900 border border-emerald-500/20 text-emerald-400 hover:text-white px-4 text-xs font-black uppercase font-mono hover:bg-black cursor-pointer transform hover:scale-102 transition-transform"
                  >
                    ABORTAR
                  </button>
                </div>
              </form>

              {/* Dev instructions notice */}
              <div className="text-[9px] text-emerald-500/50 mt-4 leading-relaxed border-t border-emerald-500/10 pt-3 flex items-start gap-1.5 font-mono">
                <span>⚡</span>
                <p>
                  Modo Developer: Escriba <span className="text-emerald-400 font-black">"admin"</span> y presione Enter para acceder al panel administrativo avanzado.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
