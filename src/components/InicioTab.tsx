import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, 
  Zap, 
  Laptop, 
  BookOpen, 
  Star, 
  Sparkles, 
  Server, 
  Clock, 
  Award, 
  CheckCircle, 
  Code, 
  FileText, 
  Database, 
  Cpu, 
  Layers, 
  Globe, 
  HelpCircle, 
  ArrowRight, 
  Search, 
  Sliders, 
  Check, 
  Info,
  X,
  Shuffle
} from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { Product, Course, TabName, CurrencyCode, CURRENCIES } from '../types';
import { motion } from 'motion/react';

interface InicioTabProps {
  featuredProducts: Product[];
  featuredCourses: Course[];
  onNavigateToTab: (tab: TabName) => void;
  onAddToCart: (item: any, type: 'product' | 'course') => void;
  headlineTitle?: string;
  headlineSubtitle?: string;
  whatsappNumber?: string;
  selectedCurrency: CurrencyCode;
}

export const InicioTab: React.FC<InicioTabProps> = ({
  featuredProducts,
  featuredCourses,
  onNavigateToTab,
  onAddToCart,
  headlineTitle,
  headlineSubtitle,
  whatsappNumber = '51975950280',
  selectedCurrency
}) => {
  const currencyConfig = CURRENCIES.find(c => c.code === selectedCurrency) || CURRENCIES[0];

  const formatPrice = (usdPrice: number) => {
    const converted = usdPrice * currencyConfig.rateFromUSD;
    return `${currencyConfig.symbol}${converted.toFixed(2)}`;
  };

  const formatSolesPrice = (usdPrice: number) => {
    const converted = usdPrice * 3.75;
    return `S/. ${converted.toFixed(2)}`;
  };

  // --- SOFT FACTORY STATE ---
  const [activeSoftType, setActiveSoftType] = useState<'web' | 'saas-billing' | 'saas-custom'>('saas-billing');
  
  // Custom Estimator States
  const [calcTier, setCalcTier] = useState<'corporativa' | 'ecommerce' | 'saas-billing' | 'saas-custom'>('saas-billing');
  const [calcModules, setCalcModules] = useState<string[]>(['billing', 'inventory', 'customers']);
  const [calcSupport, setCalcSupport] = useState<'standard' | 'priority' | 'enterprise'>('priority');

  // --- HOME PRODUCT BROWSER STATE ---
  const [prodSearch, setProdSearch] = useState('');
  const [selectedHomeCat, setSelectedHomeCat] = useState<string>('todos');
  const [expandedProdId, setExpandedProdId] = useState<string | null>(null);
  
  // Product Comparison list (max 2)
  const [comparisonList, setComparisonList] = useState<Product[]>([]);

  // List of tech descriptions for Software Factory Tabs
  const softFactoryOptions = {
    'web': {
      title: 'Desarrollo de Páginas Web & Tiendas E-Commerce',
      badge: 'MÁXIMA VELOCIDAD Y CONVERSIONES',
      desc: 'Diseñamos landing pages persuasivas, portales institucionales de alto impacto y e-commerce interactivos preparados para vender las 24 horas.',
      techs: ['React.js / Next.js', 'Tailwind CSS', 'Stripe & Culqi integrations', 'SEO Premium', 'CMS fácil autoadministrable'],
      timeline: '7 a 15 días hábiles',
      investment: 'Desde $199 USD',
      features: ['Hosting rápido de alta velocidad por 1 año', 'Certificado SSL de seguridad incluido', 'Optimizado para dispositivos móviles', 'Conexión directa a WhatsApp CRM']
    },
    'saas-billing': {
      title: 'Facturación Electrónica Integrada para Empresas',
      badge: 'HOMOLOGADO POR SUNAT / HACIENDA',
      desc: 'SaaS completo de facturación para Pymes. Emite boletas, facturas, guías de remisión, notas de crédito, firma con certificado digital y sincroniza stocks en vivo.',
      techs: ['Node.js API', 'PostgreSQL / Supabase', 'Facturación XML / UBL 2.1', 'Generador de PDF & Tickets térmicos', 'Soporte offline local'],
      timeline: '15 a 30 días hábiles',
      investment: 'Desde $399 USD',
      features: ['Sincronización automática de padrón RUC y DNI', 'Módulo de almacenes (Kardex) unificado', 'Control de caja chica diaria de ventas', 'Reportes de ganancias exportables en Excel']
    },
    'saas-custom': {
      title: 'Sistemas SaaS & ERPs Corporativos a Medida',
      badge: 'ALTA ESCALABILIDAD EN LA NUBE',
      desc: 'Creamos plataformas de suscripción mensual (SaaS) robustas, multi-tenant, paneles CRM dinámicos y herramientas ERP para digitalizar cualquier proceso de negocio.',
      techs: ['React & Express Backend', 'Microservicios Docker', 'Métricas y Gráficos en vivo', 'Seguridad JWT multi-role', 'APIs seguras REST/GraphQL'],
      timeline: '30 a 60 días hábiles',
      investment: 'Desde $799 USD',
      features: ['Estructura multiarrendatario (Multi-tenant)', 'Automatización de cobros recurrentes de suscripciones', 'Dashboard gerencial con reportes interactivos', 'Integración API con WhatsApp, Google Calendar y más']
    }
  };

  // --- DYNAMIC CALCULATIONS FOR ESTIMATOR SLIDER ---
  const calculatedBudget = useMemo(() => {
    let basePrice = 0;
    let completionDays = 10;

    // Base package selection setting
    if (calcTier === 'corporativa') {
      basePrice = 200;
      completionDays = 10;
    } else if (calcTier === 'ecommerce') {
      basePrice = 380;
      completionDays = 18;
    } else if (calcTier === 'saas-billing') {
      basePrice = 550;
      completionDays = 25;
    } else if (calcTier === 'saas-custom') {
      basePrice = 950;
      completionDays = 40;
    }

    // Add cost/days per module
    calcModules.forEach(mod => {
      if (mod === 'billing') { basePrice += 120; completionDays += 4; }
      if (mod === 'inventory') { basePrice += 90; completionDays += 3; }
      if (mod === 'customers') { basePrice += 70; completionDays += 2; }
      if (mod === 'whatsapp') { basePrice += 110; completionDays += 4; }
      if (mod === 'dashboard') { basePrice += 130; completionDays += 5; }
      if (mod === 'branch') { basePrice += 150; completionDays += 6; }
    });

    // Support Level Premium Cost multiplier
    let supportCost = 0;
    if (calcSupport === 'priority') {
      supportCost = 80;
    } else if (calcSupport === 'enterprise') {
      supportCost = 220;
    }

    const finalTotal = basePrice + supportCost;

    return {
      price: finalTotal,
      days: completionDays
    };
  }, [calcTier, calcModules, calcSupport]);

  const toggleModuleSelection = (id: string) => {
    if (calcModules.includes(id)) {
      setCalcModules(calcModules.filter(m => m !== id));
    } else {
      setCalcModules([...calcModules, id]);
    }
  };

   // Create customized link for software development quote
  const wppQuoteMessage = useMemo(() => {
    const tierName = calcTier === 'corporativa' ? 'Página Web Corporativa' : calcTier === 'ecommerce' ? 'E-Commerce Completo' : calcTier === 'saas-billing' ? 'Sistemas SaaS Facturación Sunat' : 'SaaS / ERP a la Medida';
    const modulesText = calcModules.length > 0 ? calcModules.map(m => `- ${m === 'billing' ? 'Factura XML' : m === 'inventory' ? 'Kardex Almacén' : m === 'customers' ? 'CRM Clientes' : m === 'whatsapp' ? 'Bot WhatsApp' : m === 'dashboard' ? 'Métricas' : 'Multi-Sucursal'}`).join(', ') : 'Ninguno';
    const supportText = calcSupport === 'standard' ? 'Soporte Estándar' : calcSupport === 'priority' ? 'Soporte Prioritario (24/7)' : 'Soporte Dedicado Full Enterprise';
    
    const convertedEstimateText = selectedCurrency === 'PEN'
      ? `S/. ${Math.round(calculatedBudget.price * 3.75)} PEN`
      : `${currencyConfig.symbol}${Math.round(calculatedBudget.price * currencyConfig.rateFromUSD)} ${selectedCurrency} (aprox S/. ${Math.round(calculatedBudget.price * 3.75)} PEN)`;

    const text = `Hola *TechYuls Software Factory* 🚀, acabo de cotizar un proyecto en el simulador interactivo de su web:\n\n` +
      `*🔹 Tipo:* ${tierName}\n` +
      `*🔹 Módulos:* ${modulesText}\n` +
      `*🔹 Soporte:* ${supportText}\n` +
      `*🔹 Presupuesto Estimado:* ${convertedEstimateText}\n` +
      `*🔹 Plazo estimado:* ${calculatedBudget.days} días\n\n` +
      `Me gustaría recibir un diagnóstico técnico comercial gratuito por favor.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [calcTier, calcModules, calcSupport, calculatedBudget, whatsappNumber, selectedCurrency, currencyConfig]);


  // --- PRODUCTS LIVE INTERACTIONS BROWSER ---
  const handleToggleComparison = (product: Product) => {
    const isAlreadyAdded = comparisonList.some(item => item.id === product.id);
    if (isAlreadyAdded) {
      setComparisonList(comparisonList.filter(item => item.id !== product.id));
    } else {
      if (comparisonList.length >= 2) {
        // Replace the second one or show limit toast
        setComparisonList([comparisonList[0], product]);
      } else {
        setComparisonList([...comparisonList, product]);
      }
    }
  };

  const filteredHomeProducts = useMemo(() => {
    return featuredProducts.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(prodSearch.toLowerCase()) || 
                            p.description.toLowerCase().includes(prodSearch.toLowerCase());
      const matchesTabCat = selectedHomeCat === 'todos' || 
                            p.category === selectedHomeCat;
      return matchesSearch && matchesTabCat;
    });
  }, [featuredProducts, prodSearch, selectedHomeCat]);

  return (
    <div id="inicio-tab-container" className="space-y-20 pb-16 font-sans">
      
      {/* 1. Hero Cover Banner */}
      <section className="relative overflow-hidden bg-white pt-12 pb-16 md:py-24 border-b border-gray-100">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Info Column with dynamic smooth transitions */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              <div className="inline-flex items-center gap-2 text-blue-600 text-[10px] font-bold uppercase tracking-[0.3em] font-display">
                <Sparkles size={13} className="text-blue-600 inline-block animate-spin" /> Soporte Profesional y Licencias Originales
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.0] tracking-tighter uppercase text-slate-950 font-display">
                {headlineTitle || (
                  <>
                    TU PC MÁS<br />
                    <span className="text-transparent prose-accent" style={{ WebkitTextStroke: '1.5px black', color: 'transparent' }}>RÁPIDA QUE</span><br />
                    NUNCA
                  </>
                )}
              </h1>

              <p className="text-gray-500 text-base sm:text-md leading-relaxed max-w-xl font-medium">
                {headlineSubtitle || "¿Computadora lenta? En TechYuls optimizamos tus equipos con sistemas ligeros y estables. Además, ofrecemos licencias definitivas de software, cuentas Premium profesionales como Canva Pro, y componentes de alta velocidad."}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-3">
                <motion.button
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                  id="hero-shop-cta"
                  onClick={() => onNavigateToTab('tienda')}
                  className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-extrabold text-xs uppercase tracking-[0.16em] px-9 py-4.5 rounded-none transition-all duration-150 cursor-pointer text-center shadow-[0_10px_35px_rgba(37,99,235,0.35)] flex items-center justify-center gap-2.5 border-2 border-transparent hover:border-white ring-4 ring-blue-500/10"
                >
                  <span>🛍️ VER TIENDA</span>
                  <span className="text-[9px] bg-yellow-400 text-slate-900 px-1.5 py-0.5 font-black rounded-sm leading-none shrink-0">TOP</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  id="hero-services-cta"
                  onClick={() => onNavigateToTab('servicios')}
                  className="bg-black hover:bg-gray-900 text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-none transition-all border border-black cursor-pointer text-center"
                >
                  Nuestros Servicios 🛠️
                </motion.button>
              </div>

              {/* Core quick claims */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 pt-8 border-t border-gray-100 max-w-md">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="text-blue-600 shrink-0" size={16} />
                  <span className="text-[10px] uppercase tracking-wider font-bold text-gray-700 font-mono">Licencias OEM</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="text-blue-600 shrink-0" size={16} />
                  <span className="text-[10px] uppercase tracking-wider font-bold text-gray-700 font-mono">Canva/Premium</span>
                </div>
                <div className="flex items-center gap-2">
                  <Laptop className="text-blue-600 shrink-0" size={16} />
                  <span className="text-[10px] uppercase tracking-wider font-bold text-gray-700 font-mono">Partes Pro</span>
                </div>
              </div>
            </motion.div>

            {/* Right Display Bento Column with dynamic spring animations */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="lg:col-span-5 relative hidden lg:block"
            >
              <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 350, damping: 15 }}
                  className="p-6 bg-gray-50 border border-gray-100 flex flex-col justify-between h-44 rounded-none transition-all hover:border-gray-300 cursor-default"
                >
                  <div>
                    <h3 className="font-extrabold uppercase text-xs tracking-wider mb-2 text-slate-950 font-display">Mantenimiento</h3>
                    <p className="text-[11px] text-gray-400 font-sans leading-relaxed">Optimización profunda para computadoras lentas.</p>
                  </div>
                  <span className="text-blue-600 font-bold text-[9px] font-mono tracking-widest uppercase">UPGRADE SSD / RAM</span>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 350, damping: 15 }}
                  className="p-6 bg-black text-white flex flex-col justify-between h-44 rounded-none transition-all hover:bg-zinc-900 cursor-default"
                >
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                      <h3 className="font-extrabold uppercase text-xs tracking-wider text-emerald-400 font-display">ONLINE 24/7</h3>
                    </div>
                    <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">Despacho y activaciones súper rápidas por WhatsApp.</p>
                  </div>
                  <span className="text-white font-bold text-[9px] font-mono tracking-widest uppercase flex items-center gap-1">CHAT DIRECTO⚡</span>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 350, damping: 15 }}
                  className="col-span-2 p-6 bg-gradient-to-r from-blue-900 via-blue-950 to-neutral-950 text-white flex flex-col justify-between h-40 rounded-none relative overflow-hidden border border-blue-950 cursor-default"
                >
                  <div className="absolute -right-6 -bottom-6 opacity-15 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-400 to-transparent w-40 h-40 pointer-events-none select-none rounded-full" />
                  <div>
                    <div className="inline-flex bg-blue-500/30 text-blue-300 text-[8px] font-black tracking-widest uppercase px-2.5 py-1 mb-2 font-mono border border-blue-500/20">
                      Software Factory de Vanguardia 🏭
                    </div>
                    <h3 className="font-black uppercase text-sm tracking-wide text-white font-display">Desarrollo Web & SaaS Sunat</h3>
                    <p className="text-[11px] text-blue-200 mt-1.5 leading-relaxed max-w-sm">
                      Creamos el sitio corporativo o plataforma SaaS que tu negocio necesita para escalar exponencialmente. Facturación electrónica, pasarelas de pago y ERPs.
                    </p>
                  </div>
                  <a 
                    href="#software-factory-section"
                    className="self-start text-[9.5px] uppercase tracking-widest font-black font-mono text-white underline hover:text-blue-300 mt-2.5 cursor-pointer"
                  >
                    Cotizar mi Plataforma →
                  </a>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. Key stats trust ribbon */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-black text-white rounded-none px-6 py-8 sm:px-8 sm:py-10 border border-gray-900 relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4 text-center sm:divide-x divide-gray-800">
            <div className="p-2">
              <h3 className="text-3xl sm:text-4xl font-black font-display text-blue-500 tracking-tight">950+</h3>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mt-1.5">Equipos Repotenciados</p>
            </div>
            <div className="p-2 sm:pl-6 md:pl-2">
              <h3 className="text-3xl sm:text-4xl font-black font-display text-blue-500 tracking-tight">1.2K+</h3>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mt-1.5">Licencias Despachadas</p>
            </div>
            <div className="p-2 lg:pl-6 md:pl-2">
              <h3 className="text-3xl sm:text-4xl font-black font-display text-blue-500 tracking-tight">120+</h3>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mt-1.5 font-mono">Sistemas Web & SaaS Activos</p>
            </div>
            <div className="p-2 lg:pl-6 md:pl-2">
              <h3 className="text-3xl sm:text-4xl font-black font-display text-blue-500 tracking-tight">24/7</h3>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mt-1.5">Asistencia Express</p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: SOFTWARE FACTORY, WEB DEVELOPMENT & SAAS BILLING */}
      <section id="software-factory-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] block mb-2 font-display">🏭 FÁBRICA DIGITAL DE SOFTWARE</span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 font-display uppercase tracking-tight">
            Desarrollo Web & Sistemas SaaS Completo
          </h2>
          <p className="text-gray-500 text-sm mt-3 leading-relaxed max-w-xl mx-auto">
            Llevamos tu negocio tradicional a la economía digital con plataformas estables, código veloz de última generación e integraciones financieras.
          </p>
        </div>

        {/* Modular showcase tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Tabs switch panel (5 cols) */}
          <div className="lg:col-span-4 space-y-3">
            {[
              { id: 'web', title: '🌐 Web Corporativa & E-Commerce', icon: Globe, highlight: 'Rápido & Escalable' },
              { id: 'saas-billing', title: '🧾 Facturación Electrónica SaaS', icon: FileText, highlight: 'Facturación XML Sunat' },
              { id: 'saas-custom', title: '🚀 ERP / SaaS / CRM a la Medida', icon: Cpu, highlight: 'Máximo Control Corporativo' }
            ].map((opt) => {
              const TabIcon = opt.icon;
              return (
                <button
                  key={opt.id}
                  onClick={() => setActiveSoftType(opt.id as any)}
                  className={`w-full text-left p-5 border transition-all flex items-start gap-4 cursor-pointer relative ${
                    activeSoftType === opt.id
                      ? 'bg-black text-white border-black shadow-lg translate-x-1'
                      : 'bg-white text-slate-705 hover:bg-gray-50 border-gray-150'
                  }`}
                >
                  <div className="p-2 border border-current shrink-0">
                    <TabIcon size={20} className={activeSoftType === opt.id ? 'text-blue-400' : 'text-slate-500'} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-black uppercase tracking-wider font-mono">{opt.title}</h4>
                    <span className="inline-block bg-blue-500/15 text-blue-500 text-[8px] font-bold uppercase tracking-widest px-2 py-0.5">
                      {opt.highlight}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Quick trust pledge */}
            <div className="p-5 bg-blue-50/50 border border-blue-105 space-y-3">
              <h5 className="text-[10px] font-black uppercase tracking-widest text-blue-800 font-mono flex items-center gap-1.5">
                <CheckCircle size={12} /> Garantía De Calidad De Código
              </h5>
              <p className="text-[11px] text-gray-505 leading-relaxed font-semibold">
                Nuestros desarrollos incluyen optimización SEO, hosting en contenedores Docker de Cloud Run, base de datos PostgreSQL de alta disponibilidad y código mantenible.
              </p>
            </div>
          </div>

          {/* Active Tab info sheets context (8 cols) */}
          <div className="lg:col-span-8 bg-gray-50/50 border border-gray-150 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-gray-200 pb-5">
              <div>
                <span className="text-[9px] bg-black text-white px-2 py-1 uppercase tracking-widest font-mono font-bold">
                  {softFactoryOptions[activeSoftType].badge}
                </span>
                <h3 className="text-xl font-extrabold uppercase text-slate-950 mt-2 font-display">
                  {softFactoryOptions[activeSoftType].title}
                </h3>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-[9px] text-gray-400 uppercase font-mono block">Inversión Base</span>
                <span className="text-2xl font-black text-blue-600 font-mono">{softFactoryOptions[activeSoftType].investment}</span>
              </div>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed">
              {softFactoryOptions[activeSoftType].desc}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-3">
                <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-800 font-mono">Tecnologías Utilizadas</h4>
                <div className="flex flex-wrap gap-2">
                  {softFactoryOptions[activeSoftType].techs.map((tech, i) => (
                    <span key={i} className="bg-white border border-gray-205 text-slate-700 text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pt-2">
                  <span className="text-[9px] text-gray-400 uppercase font-mono block">Tiempo Estimado de Entrega</span>
                  <span className="text-xs font-black text-slate-900 flex items-center gap-1 uppercase">
                    <Clock size={12} className="text-blue-500" /> {softFactoryOptions[activeSoftType].timeline}
                  </span>
                </div>
              </div>

              <div className="space-y-3 bg-white p-5 border border-gray-200">
                <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-800 font-mono">Beneficios Incluidos</h4>
                <ul className="space-y-2">
                  {softFactoryOptions[activeSoftType].features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-[11px] text-gray-500 font-semibold leading-tight">
                      <span className="text-emerald-500 shrink-0 mt-0.5 font-bold">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* DYNAMIC ESTIMATOR COMPONENT */}
        <div className="border border-gray-250 bg-white p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-48 h-48 bg-blue-105/20 rounded-full pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Interactive sliders (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 bg-blue-102 text-blue-700 font-mono text-[9px] font-bold uppercase tracking-widest px-2 py-0.5">
                  <Sliders size={10} /> Simulador de Proyecto SaaS
                </div>
                <h3 className="text-lg font-black uppercase tracking-wider text-slate-950 font-display">Cotiza tu plataforma en tiempo real</h3>
                <p className="text-xs text-gray-400">Selecciona el tipo de sistema, módulos requeridos y nivel de soporte técnico para calcular los costos.</p>
              </div>

              {/* Step 1: Tier Select */}
              <div className="space-y-2">
                <label className="text-[9px] text-gray-400 font-bold uppercase tracking-widest font-mono">1. Tipo de Plataforma Digital</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'corporativa', label: 'Web Simple' },
                    { id: 'ecommerce', label: 'Tienda Online' },
                    { id: 'saas-billing', label: 'Facturación XML' },
                    { id: 'saas-custom', label: 'Custom ERP / SaaS' }
                  ].map((x) => (
                    <button
                      key={x.id}
                      onClick={() => setCalcTier(x.id as any)}
                      className={`py-2 px-3 text-[10px] font-extrabold uppercase border text-center font-mono cursor-pointer transition-all ${
                        calcTier === x.id 
                          ? 'bg-black text-white border-black' 
                          : 'bg-gray-50 border-gray-300 text-slate-600 hover:bg-gray-100'
                      }`}
                    >
                      {x.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Modules Select (Checkboxes) */}
              <div className="space-y-2">
                <label className="text-[9px] text-gray-400 font-bold uppercase tracking-widest font-mono block">2. Módulos Adicionales Requeridos</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'billing', label: 'Facturación Sunat (API)', price: '+$120' },
                    { id: 'inventory', label: 'Kardex Almacén', price: '+$90' },
                    { id: 'customers', label: 'CRM Leads', price: '+$70' },
                    { id: 'whatsapp', label: 'Notif. WhatsApp', price: '+$110' },
                    { id: 'dashboard', label: 'KPIs & Gráficos', price: '+$130' },
                    { id: 'branch', label: 'Multi-Sucursales', price: '+$150' },
                  ].map((mod) => {
                    const isSelected = calcModules.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        onClick={() => toggleModuleSelection(mod.id)}
                        className={`p-3 text-left border flex items-center justify-between cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-blue-50 border-blue-400 text-slate-900 hover:bg-blue-100'
                            : 'bg-white border-gray-200 text-slate-500 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <div className={`w-3.5 h-3.5 border flex items-center justify-center shrink-0 ${isSelected ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-300'}`}>
                            {isSelected && <Check size={10} strokeWidth={3} />}
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wide font-mono">{mod.label}</span>
                        </div>
                        <span className="text-[9px] font-bold font-mono text-gray-400">{mod.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: SLA level */}
              <div className="space-y-2">
                <label className="text-[9px] text-gray-400 font-bold uppercase tracking-widest font-mono">3. Nivel de Soporte y SLA</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'standard', label: 'Estándar', sub: 'Horas hábiles', cost: '+$0' },
                    { id: 'priority', label: 'Prioritario', sub: '24/7 Crítico', cost: '+$80' },
                    { id: 'enterprise', label: 'Enterprise', sub: 'SLA Dedicado', cost: '+$220' }
                  ].map((sla) => (
                    <button
                      key={sla.id}
                      onClick={() => setCalcSupport(sla.id as any)}
                      className={`p-2.5 text-left border cursor-pointer transition-all ${
                        calcSupport === sla.id 
                          ? 'border-black bg-slate-50' 
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold uppercase tracking-wider font-mono">{sla.label}</span>
                        <span className="text-[8px] bg-gray-100 px-1.5 py-0.5 font-bold font-mono text-slate-600">{sla.cost}</span>
                      </div>
                      <p className="text-[8px] text-gray-400 uppercase tracking-wider font-mono mt-0.5">{sla.sub}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quote output card (5 cols) */}
            <div className="lg:col-span-5 bg-black text-white p-6 sm:p-8 space-y-6 border border-slate-900">
              <div className="text-center font-mono space-y-1 border-b border-gray-900 pb-4">
                <span className="text-[9px] uppercase tracking-widest font-bold text-gray-400">PRESUPUESTO ESTIMADO DE INVERSIÓN</span>
                <div className="text-4xl font-extrabold text-blue-450">{formatPrice(calculatedBudget.price)} <span className="text-sm font-bold text-gray-500">{selectedCurrency}</span></div>
                {selectedCurrency !== 'PEN' && (
                  <div className="text-[11px] font-bold text-emerald-400 uppercase mt-1">S/. {Math.round(calculatedBudget.price * 3.75)} PEN aprox</div>
                )}
              </div>

              <div className="space-y-4 text-xs font-mono">
                <div className="flex justify-between items-center text-gray-400 border-b border-gray-990 pb-2">
                  <span>Plazo de Entrega:</span>
                  <span className="font-bold text-white uppercase">{calculatedBudget.days} días calendario</span>
                </div>
                <div className="flex justify-between items-center text-gray-400 border-b border-gray-990 pb-2">
                  <span>Código Asegurado:</span>
                  <span className="font-bold text-green-400">100% GARANTIZADO</span>
                </div>
                <div className="flex justify-between items-center text-gray-400">
                  <span>Incluye Servidores:</span>
                  <span className="font-bold text-white uppercase">SÍ (AWS / CloudRun)</span>
                </div>
              </div>

              <a
                href={wppQuoteMessage}
                target="_blank"
                rel="no-referrer"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] uppercase tracking-widest py-4 rounded-none transition-colors duration-150 cursor-pointer flex items-center justify-center gap-2"
              >
                Solicitar Diagnóstico por WhatsApp 💬
              </a>
              <p className="text-[8.5px] text-zinc-500 text-center font-mono uppercase tracking-wider">
                *La simulación calcula una estimación inicial de desarrollo. Sujeta a términos comerciales.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Interactive PC Optimización Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] block mb-2 font-display">⚡ RENDIMIENTO DE PC</span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 font-display uppercase tracking-tight">
            ¿Tu Laptop está lenta? ¡La resucitamos!
          </h2>
          <p className="text-gray-500 text-sm mt-3 leading-relaxed max-w-xl mx-auto">
            Nuestra especialidad es depurar sistemas pesados e instalar un <strong className="text-black">Windows Liviano</strong> (modificado estable) sin telemetría ni servicios basura, optimizando la RAM hasta en un 60%. ¡Compruébalo abajo!
          </p>
        </div>

        <div className="border border-gray-100 p-2 bg-gray-50/30">
          <BeforeAfterSlider />
        </div>
      </section>

      {/* 4. Products Highlight Section with LIVE FILTERS & COMPARATIVE MATRIX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title panel & Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gray-100 pb-6">
          <div className="text-left">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] block mb-1">🛒 EXPLORADOR INTERACTIVO</span>
            <h2 className="text-3xl font-black text-slate-950 uppercase tracking-tight font-display">Nuestros Productos</h2>
            <p className="text-xs text-gray-400 mt-1">Filtra licencias, compara características técnicas y agrégalas de forma instantánea al carrito.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0 select-none">
            {/* Realtime Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar licencias, Canva..."
                value={prodSearch}
                onChange={(e) => setProdSearch(e.target.value)}
                className="w-full sm:w-60 text-xs font-medium border border-gray-300 px-3.5 py-2.5 pl-8 focus:outline-none focus:ring-1 focus:ring-black bg-white rounded-none"
              />
              <Search size={13} className="absolute left-3 top-3.5 text-gray-400" />
              {prodSearch && (
                <button onClick={() => setProdSearch('')} className="absolute right-3 top-3 text-gray-400 hover:text-black">
                  <X size={12} />
                </button>
              )}
            </div>
            
            <button
              onClick={() => onNavigateToTab('tienda')}
              className="text-blue-600 hover:text-white hover:bg-black text-[10px] font-black uppercase tracking-widest px-4 py-2.5 bg-gray-50 border border-gray-200 transition-all cursor-pointer font-mono flex items-center justify-center gap-1.5"
            >
              Catálogo Completo →
            </button>
          </div>
        </div>

        {/* Live Filter chips */}
        <div className="flex flex-wrap gap-1.5 justify-start">
          {[
            { id: 'todos', label: 'TODOS LOS PRODUCTOS 👀' },
            { id: 'licencias', label: '🔐 LICENCIAS DE SOFTWARE' },
            { id: 'cuentas', label: '💎 CUENTAS PREMIUM' },
            { id: 'almacenamiento', label: '💾 DISCOS & RAM' },
            { id: 'accesorios', label: '🔌 HARDWARE Y ACCESORIOS' }
          ].map((catChip) => (
            <button
              key={catChip.id}
              onClick={() => setSelectedHomeCat(catChip.id)}
              className={`text-[9.5px] font-bold uppercase tracking-widest font-mono px-3.5 py-2 border transition-all cursor-pointer ${
                selectedHomeCat === catChip.id
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-slate-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {catChip.label}
            </button>
          ))}
        </div>

        {/* ACTIVE COMPARISON FLUID SHEET */}
        {comparisonList.length > 0 && (
          <div className="bg-slate-950 text-white p-5 border border-slate-800 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-900 pb-3">
              <div className="flex items-center gap-2">
                <Shuffle size={14} className="text-blue-450 animate-pulse" />
                <h4 className="text-xs font-black uppercase tracking-widest font-mono">Comparador Técnico Comercial ({comparisonList.length}/2)</h4>
              </div>
              <button 
                onClick={() => setComparisonList([])}
                className="text-[10px] text-gray-500 hover:text-white uppercase font-mono cursor-pointer flex items-center gap-1"
              >
                <X size={12} /> Limpiar Comparación
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {comparisonList.map((cProd) => (
                <div key={cProd.id} className="bg-slate-900/50 border border-slate-800 p-4 flex gap-4 items-start relative">
                  <button 
                    onClick={() => handleToggleComparison(cProd)}
                    className="absolute top-2 right-2 text-gray-500 hover:text-white"
                  >
                    <X size={13} />
                  </button>
                  <img src={cProd.image} className="w-14 h-14 object-cover border border-slate-700 shrink-0" referrerPolicy="no-referrer" />
                  <div className="space-y-1.5 text-left">
                    <span className="text-[8px] bg-blue-500/10 text-blue-450 border border-blue-500/15 font-mono font-bold uppercase tracking-wider px-1.5 py-0.5">
                      {cProd.category.toUpperCase()}
                    </span>
                    <h5 className="text-xs font-bold uppercase line-clamp-1 text-white">{cProd.name}</h5>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[10px] font-mono text-zinc-400">
                      <div>Precio: <span className="text-emerald-400 font-bold">{formatPrice(cProd.price)}</span></div>
                      <div>Stock: <span className="font-bold text-white">{cProd.stock} u.</span></div>
                      <div className="col-span-2 mt-1 italic text-zinc-500">
                        "{cProd.description.substring(0, 60)}..."
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {comparisonList.length === 1 && (
                <div className="border border-dashed border-slate-800 p-4 flex items-center justify-center text-xs font-mono text-slate-500 uppercase">
                  Agrega otro producto para comparar fichas técnicas
                </div>
              )}
            </div>

            {comparisonList.length === 2 && (
              <div className="bg-slate-900 p-4 border border-slate-800 text-left">
                <h5 className="text-[10px] font-black uppercase tracking-widest font-mono text-blue-400 mb-2">Análisis de Valores Compuestos</h5>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono text-gray-400">
                  <div className="sm:border-r border-slate-800 pr-2 pb-2 sm:pb-0">
                    <span className="text-[9px] text-gray-500 block uppercase font-bold">Diferencia de Precio:</span>
                    <span className="text-white font-bold">
                      {formatPrice(Math.abs(comparisonList[0].price - comparisonList[1].price))}
                    </span>
                  </div>
                  <div className="sm:border-r border-slate-800 pr-2 pb-2 sm:pb-0">
                    <span className="text-[9px] text-gray-500 block uppercase font-bold">Relación Calificaciones:</span>
                    <span className="text-amber-400 font-bold">
                      {comparisonList[0].rating}★ vs {comparisonList[1].rating}★
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-500 block uppercase font-bold">Recomendación Combo:</span>
                    <button
                      onClick={() => {
                        onAddToCart(comparisonList[0], 'product');
                        onAddToCart(comparisonList[1], 'product');
                        setComparisonList([]);
                      }}
                      className="text-blue-450 hover:underline hover:text-white transition-all font-bold uppercase text-[9.5px] cursor-pointer"
                    >
                      ADQUIRIR AMBOS JUNTOS 🛒
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Dynamic products list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredHomeProducts.map((p) => {
            const hasPromo = p.originalPrice && p.originalPrice > p.price;
            const discount = hasPromo ? Math.round(((p.originalPrice! - p.price) / p.originalPrice!) * 100) : 0;
            const isComparing = comparisonList.some(item => item.id === p.id);
            const isSpecsExpanded = expandedProdId === p.id;

            return (
              <div key={p.id} className="group bg-white rounded-none border border-gray-150 flex flex-col justify-between overflow-hidden hover:border-gray-300 transition-all shadow-sm">
                
                {/* Media header panel */}
                <div className="relative bg-gray-50 aspect-[4/3] flex items-center justify-center overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale-25 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 animate-fade-in"
                  />
                  {hasPromo && (
                    <span className="absolute top-3 left-3 bg-red-650 text-white text-[9px] font-black tracking-widest uppercase py-1 px-2">
                      -{discount}% DE DESCUENTO
                    </span>
                  )}
                  <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                    <span className="bg-black text-white text-[9px] font-bold py-1 px-2 tracking-widest uppercase">
                      {p.category === 'licencias' ? '🔐 DIGITAL' : p.category === 'cuentas' ? '💎 PREMIUM' : '🔌 HARDWARE'}
                    </span>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4 text-left">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center gap-1">
                      <span className="text-[9px] font-black uppercase tracking-widest text-blue-600">
                        {p.category === 'cuentas' ? 'CUENTA PREMIUM' : p.category === 'licencias' ? 'licencias de soft' : p.category === 'almacenamiento' ? 'DISCOS / RAM' : 'PRODUCTO CORPORATIVO'}
                      </span>
                      <span className="text-[9px] font-mono text-slate-400 font-bold">Stock: {p.stock} u.</span>
                    </div>

                    <h3 className="font-extrabold text-sm text-slate-950 group-hover:text-blue-600 transition-colors line-clamp-1 block leading-tight font-display uppercase tracking-tight">
                      {p.name}
                    </h3>
                    
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                      {p.description}
                    </p>

                    {/* Star ratings */}
                    <div className="flex items-center gap-1.5 py-1">
                      <div className="flex text-amber-500">
                        <Star size={11} fill="currentColor" />
                        <Star size={11} fill="currentColor" />
                        <Star size={11} fill="currentColor" />
                        <Star size={11} fill="currentColor" />
                        <Star size={11} fill="currentColor" />
                      </div>
                      <span className="text-[9px] text-gray-400 font-bold font-mono">({p.rating})</span>
                    </div>

                    {/* CLICK TO EXPAND DETAILS DROPDOWN */}
                    <div className="pt-2 border-t border-gray-100">
                      <button
                        onClick={() => setExpandedProdId(isSpecsExpanded ? null : p.id)}
                        className="text-[9.5px] uppercase font-bold tracking-widest font-mono text-slate-500 hover:text-black flex items-center gap-1 focus:outline-none cursor-pointer"
                      >
                        <Info size={11} className="text-blue-500" />
                        {isSpecsExpanded ? 'Ocultar Ficha Técnica ▲' : 'Ver Ficha Técnica ▼'}
                      </button>

                      {isSpecsExpanded && (
                        <div className="mt-2 pr-2 space-y-1.5 bg-gray-50 p-2.5 border border-gray-200 animate-slide-down">
                          {p.details && p.details.length > 0 ? (
                            p.details.map((dt, idx) => (
                              <div key={idx} className="flex gap-1.5 items-start text-[10px] text-slate-600 leading-tight">
                                <span className="text-blue-500 font-bold">•</span>
                                <span className="font-semibold text-gray-700">{dt}</span>
                              </div>
                            ))
                          ) : (
                            <span className="text-[10px] text-gray-400 uppercase font-mono block">Garantía total TechYuls de 1 año</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pricing and Action pane */}
                  <div>
                    <div className="flex items-baseline gap-2 pb-3">
                      <span className="text-lg font-black text-slate-955 font-display">{formatPrice(p.price)}</span>
                      {hasPromo && (
                        <span className="text-xs text-gray-400 line-through font-mono">{formatPrice(p.originalPrice!)}</span>
                      )}
                    </div>

                    <div className="grid grid-cols-4 gap-1.5">
                      <button
                        onClick={() => handleToggleComparison(p)}
                        title={isComparing ? "Remover de la comparación" : "Comparar producto"}
                        className={`col-span-1 border flex items-center justify-center cursor-pointer transition-all ${
                          isComparing 
                            ? 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700' 
                            : 'bg-white border-gray-300 text-slate-600 hover:bg-gray-100'
                        }`}
                      >
                        <Shuffle size={14} className={isComparing ? 'text-white' : 'text-slate-500'} />
                      </button>

                      <button
                        id={`p-add-${p.id}`}
                        onClick={() => onAddToCart(p, 'product')}
                        className="col-span-3 bg-black hover:bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest py-3 rounded-none transition-colors duration-150 cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        Añadir 🛒
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}

          {filteredHomeProducts.length === 0 && (
            <div className="col-span-1 sm:col-span-2 lg:col-span-4 p-12 text-center border border-dashed border-gray-200">
              <p className="text-xs text-gray-400 font-mono uppercase">Ningún producto destacado coincide con los filtros aplicados</p>
              <button 
                onClick={() => { setProdSearch(''); setSelectedHomeCat('todos'); }}
                className="text-[9.5px] uppercase font-bold font-mono tracking-widest text-blue-600 mt-2 hover:underline"
              >
                Restablecer Filtros
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. Courses Highlight Section */}
      <section className="bg-gray-50/50 border-y border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-gray-200/50 pb-6">
            <div className="text-left">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] block mb-1">🎓 CURSOS PREMIUM</span>
              <h2 className="text-3xl font-black text-slate-950 uppercase tracking-tight font-display">Formación Certificada</h2>
            </div>
            <button
              onClick={() => onNavigateToTab('curso')}
              className="text-blue-600 hover:text-black text-xs font-bold uppercase tracking-widest flex items-center gap-1 transition-all cursor-pointer font-mono pb-1 border-b-2 border-transparent hover:border-black"
            >
              VER TODOS LOS CURSOS →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredCourses.map((c) => {
              return (
                <div key={c.id} className="bg-white rounded-none border border-gray-100 overflow-hidden flex flex-col sm:flex-row hover:border-gray-200 transition-colors">
                  <div className="sm:w-2/5 relative shrink-0 bg-gray-100">
                    <img
                      src={c.image}
                      alt={c.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-48 sm:h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-blue-600 text-white text-[9px] font-black tracking-widest uppercase px-2.5 py-1">
                      OFERTA ACTIVA
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
                    <div>
                      <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block mb-1 font-mono">{c.duration}</span>
                      <h3 className="font-extrabold text-base text-slate-950 line-clamp-2 block leading-snug font-display uppercase tracking-tight">
                        {c.name}
                      </h3>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed line-clamp-2">
                        {c.description}
                      </p>
                      
                      <div className="mt-4 flex flex-wrap gap-2 animate-fade-in">
                        <span className="text-[9px] bg-gray-50 border border-gray-100 text-slate-600 font-bold px-2 py-1 uppercase tracking-wider font-mono">Clases: {c.lessons}</span>
                        <span className="text-[9px] bg-gray-50 border border-gray-100 text-slate-600 font-bold px-2 py-1 uppercase tracking-wider font-mono">{c.teacher}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-105 flex items-center justify-between">
                      <div>
                        {c.originalPrice && (
                          <span className="text-xs text-gray-400 block line-through font-mono">{formatSolesPrice(c.originalPrice)}</span>
                        )}
                        <span className="text-xl font-black text-slate-950 font-display">{formatSolesPrice(c.price)}</span>
                      </div>

                      <button
                        id={`c-add-${c.id}`}
                        onClick={() => onAddToCart(c, 'course')}
                        className="bg-black hover:bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-5 py-3 rounded-none transition-colors cursor-pointer"
                      >
                        Comprar Curso 🎓
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Why choose us benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 bg-white rounded-none border border-gray-100 p-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] block mb-2">🏅 GARANTÍA TECHYULS</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 uppercase tracking-tight font-display">Soporte y Confianza Profesional</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="space-y-4 p-6 bg-gray-50/50 border border-gray-100 rounded-none">
            <div className="w-10 h-10 bg-black text-white rounded-none flex items-center justify-center font-bold text-[10px] uppercase font-mono">
              01
            </div>
            <h4 className="font-extrabold text-sm text-slate-950 uppercase tracking-tight font-display">Licencias 100% Originales</h4>
            <p className="text-xs text-gray-400 leading-relaxed font-sans font-semibold">
              No vendemos activadores ilegales con malware o virus spywares. Despachamos claves Retail y OEM oficiales de Microsoft, ligadas directamente a tu cuenta.
            </p>
          </div>

          <div className="space-y-4 p-6 bg-gray-50/50 border border-gray-100 rounded-none">
            <div className="w-10 h-10 bg-black text-white rounded-none flex items-center justify-center font-bold text-[10px] uppercase font-mono">
              02
            </div>
            <h4 className="font-extrabold text-sm text-slate-950 uppercase tracking-tight font-display">Entrega Digital Express</h4>
            <p className="text-xs text-gray-400 leading-relaxed font-sans font-semibold">
              Conexión inmediata. Si compras licencias de software, el código y link de descarga oficial se envían a tu WhatsApp o correo en menos de 15 minutos.
            </p>
          </div>

          <div className="space-y-4 p-6 bg-gray-50/50 border border-gray-100 rounded-none">
            <div className="w-10 h-10 bg-black text-white rounded-none flex items-center justify-center font-bold text-[10px] uppercase font-mono">
              03
            </div>
            <h4 className="font-extrabold text-sm text-slate-950 uppercase tracking-tight font-display">Asistencia Completa</h4>
            <p className="text-xs text-gray-400 leading-relaxed font-sans font-semibold">
              ¿No sabes instalarlo? Nuestro equipo técnico te ayuda de manera remota paso a paso si lo requieres por AnyDesk, Zoom o WhatsApp sin costos adicionales.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
