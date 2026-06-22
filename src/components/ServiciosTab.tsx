import React, { useState } from 'react';
import { Laptop, Zap, Wrench, ShieldAlert, Check, HelpCircle, Calculator, PhoneCall, ChevronDown, ChevronUp } from 'lucide-react';
import { servicesData } from '../data';
import { motion, AnimatePresence } from 'motion/react';

// Map icon string to Lucide JSX
const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'Laptop': return <Laptop className="w-5 h-5 text-blue-600" />;
    case 'Zap': return <Zap className="w-5 h-5 text-blue-600 animate-pulse" />;
    case 'Wrench': return <Wrench className="w-5 h-5 text-blue-600" />;
    case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-blue-600" />;
    default: return <Laptop className="w-5 h-5 text-blue-600" />;
  }
};

interface ServiciosTabProps {
  whatsappNumber?: string;
}

export const ServiciosTab: React.FC<ServiciosTabProps> = ({ whatsappNumber = '51975950280' }) => {
  // Quote Builder State
  const [selectedItems, setSelectedItems] = useState<string[]>(['windows-liviano']);
  const [expandedFaqId, setExpandedFaqId] = useState<number | null>(0);

  const quoteOptions = [
    { id: 'windows-liviano', label: 'Instalación Windows Liviano + Drivers', price: 25 },
    { id: 'office-pro', label: 'Licencia Digital Office 2021 Pro Permanente', price: 30 },
    { id: 'manto-fisico', label: 'Limpieza Física De PC + Pasta Térmica MX-4', price: 20 },
    { id: 'antivirus-kasp', label: 'Antivirus Premium Original (1 Año / 1 PC)', price: 15 },
    { id: 'repotenciacion-ssd', label: 'Instalación de SSD 480GB (Incluye clonado)', price: 45 },
    { id: 'ampliacion-ram', label: 'Incremento de RAM DDR4 a 16GB', price: 35 },
  ];

  const handleToggleOption = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(item => item !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const calculatedTotal = quoteOptions
    .filter(opt => selectedItems.includes(opt.id))
    .reduce((acc, opt) => acc + opt.price, 0);

  // Send interactive quote via WhatsApp
  const handleSendQuoteWhatsApp = () => {
    const selectedDetails = quoteOptions.filter(opt => selectedItems.includes(opt.id));
    if (selectedDetails.length === 0) return;

    let text = '🛠️ *COTIZACIÓN DE SERVICIOS - TECHYULS* 🛠️\n';
    text += '=================================\n';
    text += '¡Hola TechYuls! He calculado un presupuesto en su cotizador web y deseo agendar una cita para mi computadora:\n\n';

    selectedDetails.forEach(opt => {
      text += `✅ ${opt.label} ($${opt.price} USD)\n`;
    });

    text += '\n=================================\n';
    text += `💵 *PRESUPUESTO ESTIMADO:* S/. ${Math.round(calculatedTotal * 3.75)} PEN / $${calculatedTotal} USD\n\n`;
    text += '💻 *DATOS DE MI PC:* (Favor indicar si es Laptop o PC de Escritorio localmente).\n';
    text += '¡Deseo coordinar la fecha de atención!';

    const encodedText = encodeURIComponent(text);
    const cleanNumber = whatsappNumber.replace(/\D/g, '');
    window.open(`https://api.whatsapp.com/send?phone=${cleanNumber}&text=${encodedText}`, '_blank');
  };

  const faqs = [
    {
      id: 0,
      question: '¿Qué es exactamente un "Windows Liviano"?',
      answer: 'Es un sistema Windows oficial al cual se le han desactivado decenas de servicios en segundo plano innecesarios (como la búsqueda de telemetrías invasivas, Cortana, animaciones redundantes de Microsoft, etc.). Esto permite que el sistema corra mucho más rápido, optimizando el uso del procesador y reduciendo la RAM hasta en un 60%. Es ideal para revivir laptops lentas.'
    },
    {
      id: 1,
      question: '¿Cómo me entregan las licencias digitales?',
      answer: 'Toda licencia autorizada se despacha de inmediato de manera digital por WhatsApp o correo electrónico. Recibes la clave oficial de activación alfanumérica de 25 caracteres, el enlace seguro de descarga oficial directa de los servidores de Microsoft y una guía en PDF paso a paso muy fácil de entender.'
    },
    {
      id: 2,
      question: '¿Qué pasa si tengo problemas para activar mi clave?',
      answer: 'Tu compra incluye total garantía de por vida. En caso de experimentar cualquier error, simplemente ponte en contacto con nuestro equipo de Soporte Técnico vía WhatsApp. Si resulta necesario, nos conectaremos contigo de forma remota y rápida vía AnyDesk para realizar la activación por ti de manera gratuita.'
    }
  ];

  return (
    <div id="servicios-tab-root" className="space-y-16 pb-12 font-sans text-slate-800">
      
      {/* 1. Header Hero Panel */}
      <motion.section 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto space-y-4 pt-10 px-4"
      >
        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] font-display block mb-1">
          NUESTRAS ESPECIALIDADES
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight font-display leading-[1.1]">
          SOPORTE TÉCNICO PROFESIONAL
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
          ¿Problemas de velocidad o licencias? Ofrecemos soporte técnico de alta precisión (digital y presencial) para revitalizar ordenadores con recursos limitados.
        </p>
      </motion.section>

      {/* 2. Grid list of services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {servicesData.map((s, idx) => (
          <motion.div 
            key={s.id} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-none border border-gray-150 p-6 sm:p-8 flex flex-col justify-between hover:border-gray-300 transition-all shadow-sm cursor-default"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="p-3 bg-gray-50 border border-gray-150 rounded-none text-black">
                  {getServiceIcon(s.iconName)}
                </div>
                <div className="flex gap-2">
                  {s.badge && (
                    <span className="text-[9px] bg-blue-600 text-white font-extrabold px-2.5 py-0.5 uppercase tracking-widest rounded-none">
                      {s.badge}
                    </span>
                  )}
                  <span className="text-[9px] bg-slate-950 text-white font-extrabold px-2.5 py-0.5 rounded-none font-mono tracking-widest uppercase">
                    {s.priceLabel}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-left">
                <h3 className="text-lg font-extrabold text-slate-950 uppercase tracking-tight font-display">{s.name}</h3>
                <p className="text-xs leading-relaxed text-slate-400">{s.description}</p>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-gray-100 text-left">
                {s.features.map((feat, featureIdx) => (
                  <li key={featureIdx} className="flex items-start gap-2.5 text-xs text-slate-500 font-medium">
                    <Check size={13} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="pt-6">
              <motion.button
                id={`quote-btn-${s.id}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const preselectId = 
                    s.id === 's-instalacion' ? 'office-pro' : 
                    s.id === 's-optimizacion' ? 'windows-liviano' : 
                    s.id === 's-mantenimiento' ? 'manto-fisico' : 'antivirus-kasp';
                  
                  if (!selectedItems.includes(preselectId)) {
                    setSelectedItems([preselectId]);
                  }
                  
                  const targetEl = document.getElementById('budget-calculator-section');
                  if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full text-center bg-white hover:bg-black border border-gray-200 hover:border-black text-black hover:text-white font-bold py-3 rounded-none transition-colors text-[10px] uppercase tracking-widest cursor-pointer"
              >
                Cargar Presupuesto en Calculadora
              </motion.button>
            </div>
          </motion.div>
        ))}
      </section>

      {/* 3. Interactive Quote Budget Calculator Section */}
      <section id="budget-calculator-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-black text-white rounded-none p-6 sm:p-10 border border-zinc-900 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-64 h-64 bg-blue-500/5 rounded-full pointer-events-none blur-3xl" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Options panel (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div>
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.3em] block mb-1 font-display">
                  📐 HÉRCULES ESTIMATOR
                </span>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight uppercase font-display leading-[1.2]">
                  Construye tu Presupuesto a Medida
                </h2>
                <p className="text-gray-400 text-xs sm:text-sm mt-2 leading-relaxed">
                  Elige los servicios que necesite tu computadora. Mira el valor total estimado y agenda tu cita por WhatsApp en un solo clic. ¡Ahorra en combinaciones de repotenciación!
                </p>
              </div>

              {/* Checklist list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {quoteOptions.map((opt) => {
                  const isChecked = selectedItems.includes(opt.id);
                  return (
                    <motion.div 
                      key={opt.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleToggleOption(opt.id)}
                      className={`p-3.5 rounded-none border cursor-pointer select-none transition-all flex items-center justify-between gap-3 ${
                        isChecked 
                          ? 'bg-blue-600/10 border-blue-600 text-white ring-1 ring-blue-500/20' 
                          : 'bg-zinc-950 border-zinc-950 text-gray-400 hover:bg-zinc-900 hover:border-zinc-850'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-4 h-4 flex items-center justify-center shrink-0 border rounded-none transition-all ${
                          isChecked ? 'bg-blue-600 border-blue-600 text-white' : 'border-zinc-800 bg-transparent'
                        }`}>
                          {isChecked && <Check size={10} className="text-white font-black" />}
                        </div>
                        <span className="text-xs font-semibold leading-tight">{opt.label}</span>
                      </div>
                      <span className="font-mono text-xs font-bold shrink-0 text-gray-300">${opt.price} USD</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Summary Panel (5 cols) */}
            <div className="lg:col-span-5 bg-zinc-950 p-6 rounded-none border border-zinc-900 flex flex-col justify-between space-y-6 h-full text-left">
              <div>
                <h3 className="font-extrabold text-[10px] uppercase tracking-widest text-blue-500 mb-4 pb-2 border-b border-zinc-900 font-display">
                  Resumen de tu Cotización
                </h3>
                
                {/* Dynamically selected list */}
                <div className="space-y-2.5 max-h-[140px] overflow-y-auto pr-1">
                  {selectedItems.length === 0 ? (
                    <p className="text-zinc-500 text-xs italic text-center py-4">Selecciona opciones de la izquierda para cotizar.</p>
                  ) : (
                    quoteOptions
                      .filter(opt => selectedItems.includes(opt.id))
                      .map((opt) => (
                        <div key={opt.id} className="flex justify-between items-center text-xs text-zinc-300 font-medium">
                          <span className="truncate max-w-[200px] text-zinc-400">{opt.label}</span>
                          <span className="font-mono text-zinc-300 shrink-0">${opt.price} USD</span>
                        </div>
                      ))
                  )}
                </div>
              </div>

              <div>
                <div className="pt-4 border-t border-zinc-900 flex justify-between items-baseline mb-4">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Total Estimado</span>
                  <div className="text-right">
                    <span className="text-3xl font-black font-display text-blue-500">${calculatedTotal} <span className="text-xs font-bold text-gray-400 font-sans">USD</span></span>
                    <p className="text-[11px] text-emerald-400 font-mono font-bold uppercase tracking-wider">S/. {Math.round(calculatedTotal * 3.75)} PEN aprox</p>
                  </div>
                </div>

                <motion.button
                  id="send-calculator-quote-btn"
                  whileHover={{ scale: selectedItems.length === 0 ? 1 : 1.03 }}
                  whileTap={{ scale: selectedItems.length === 0 ? 1 : 0.98 }}
                  onClick={handleSendQuoteWhatsApp}
                  disabled={selectedItems.length === 0}
                  className={`w-full font-bold py-3.5 px-4 rounded-none flex items-center justify-center gap-2 transition-colors text-[10px] uppercase tracking-widest cursor-pointer ${
                    selectedItems.length === 0 
                      ? 'bg-zinc-900 text-zinc-650 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  <PhoneCall size={14} />
                  <span>Agendar por WhatsApp ⚡</span>
                </motion.button>
                <p className="text-[9px] text-zinc-500 text-center mt-2 font-mono uppercase tracking-wider">
                  Atención remota vía AnyDesk o presencial a coordinar en el chat.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Frequently Asked Questions FAQ element is now toggle-expandable */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] block mb-1">MÉTODO TECHYULS</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 uppercase tracking-tight font-display">Preguntas Frecuentes de Clientes</h2>
          <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">Presiona para revelar respuestas correspondientes</p>
        </div>

        <div className="space-y-3.5 text-left">
          {faqs.map((fItem) => {
            const isFaqExpanded = expandedFaqId === fItem.id;
            return (
              <div 
                key={fItem.id} 
                className="bg-white border border-gray-150 rounded-none overflow-hidden hover:border-gray-300 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setExpandedFaqId(isFaqExpanded ? null : fItem.id)}
                  className="w-full text-left p-5 flex items-center justify-between font-display uppercase tracking-tight text-slate-950 font-black text-sm bg-white hover:bg-slate-50 transition-colors focus:outline-none cursor-pointer"
                >
                  <span>{fItem.question}</span>
                  <span className="text-blue-600 shrink-0 ml-4">
                    {isFaqExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isFaqExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="p-5 pt-0 border-t border-gray-100 text-xs text-slate-500 leading-relaxed font-semibold">
                        {fItem.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
