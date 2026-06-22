import React, { useState, useEffect } from 'react';
import { X, Send, Sparkles, Check, Laptop, Cpu, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WhatsAppFloatingProps {
  whatsappNumber?: string;
}

export const WhatsAppFloating: React.FC<WhatsAppFloatingProps> = ({ whatsappNumber = '51975950280' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [message, setMessage] = useState('');
  
  // Live simulation states
  const [isTyping, setIsTyping] = useState(false);
  const [activeAgent, setActiveAgent] = useState<'yuls' | 'doris'>('yuls');

  const agents = {
    yuls: {
      name: 'Yuls',
      role: 'Soporte y Licencias 💻',
      status: 'En línea',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
      initialMsg: '¡Hola! Soy Yuls, especialista en Soporte TI de TechYuls. Te ayudo en minutos con activaciones estables de Windows, licencias Office y potenciación profunda de laptops lentas. ¿Qué inconveniente presenta tu equipo?',
      quickReplies: [
        '💻 Formatear mi PC / Laptop lenta',
        '🔐 Comprar Licencia Windows u Office',
        '⚡ Comprar cuenta Canva Pro Premium',
        '💾 Presupuesto Disco Sólido SSD / RAM'
      ]
    },
    doris: {
      name: 'Doris',
      role: 'Sistemas & SaaS Sunat 🏭',
      status: 'SLA Prioritario',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
      initialMsg: '¡Hola! Soy Doris del área de Fábrica de Sistemas. Te asisto cotizando tu sitio web, tienda online e-commerce o sistemas SaaS multi-tenant con Factura XML Sunat homologada. ¿Qué proyecto deseas desarrollar?',
      quickReplies: [
        '🌐 Automatizar Facturación Electrónica',
        '🏬 Crear una Tienda Virtual / E-commerce',
        '🚀 Cotizar ERP / SaaS a medida',
        '📚 Consultas de Capacitaciones y Cursos'
      ]
    }
  };

  // Launch initial popup reminder
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowTooltip(true);
      }
    }, 4500);
    return () => clearTimeout(timer);
  }, [isOpen]);

  // Handle agent typing effects
  useEffect(() => {
    if (isOpen) {
      setIsTyping(true);
      const timer = setTimeout(() => {
        setIsTyping(false);
      }, 1100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, activeAgent]);

  const handleOpenChat = () => {
    setIsOpen(!isOpen);
    setShowTooltip(false);
    setHasUnread(false);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const finalMsg = message.trim();
    const cleanNumber = whatsappNumber.replace(/\D/g, '');
    const defaultMsg = activeAgent === 'yuls' 
      ? 'Hola Yuls! Deseo optimizar mi computadora y consultar licencias.' 
      : 'Hola Doris! Me gustaría cotizar un sistema a medida para mi negocio.';
      
    const formattedMsg = encodeURIComponent(finalMsg || defaultMsg);
    window.open(`https://api.whatsapp.com/send?phone=${cleanNumber || '51975950280'}&text=${formattedMsg}`, '_blank');
    setMessage('');
    setIsOpen(false);
  };

  const handleQuickClick = (text: string) => {
    setMessage(text);
    // Auto-focus input
    const inputEl = document.getElementById('whatsapp-chat-input-new');
    if (inputEl) inputEl.focus();
  };

  return (
    <div id="whatsapp-premium-container" className="fixed bottom-6 right-6 z-50 font-sans text-left">
      <AnimatePresence>
        {/* Dynamic Welcome Tooltip Bubble */}
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute bottom-18 right-2 w-72 bg-slate-900 text-white rounded-none shadow-2xl p-4 border border-zinc-800 mb-2 overflow-hidden"
          >
            {/* Visual backdrop accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />
            
            <button 
              id="close-tooltip-premium"
              onClick={() => setShowTooltip(false)} 
              className="absolute top-2 right-2 text-zinc-500 hover:text-white transition-colors cursor-pointer"
            >
              <X size={13} />
            </button>

            <div className="flex items-start gap-2.5 relative z-10">
              <div className="w-2 h-2 bg-emerald-500 mt-1.5 rounded-full animate-ping shrink-0" />
              <div>
                <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest font-mono">ASISTENCIA DIRECTA</p>
                <h4 className="text-xs font-black uppercase tracking-tight font-display mt-0.5 text-white">¿Cómo aceleramos tus procesos?</h4>
                <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">
                  Consigue soporte técnico experto para optimizar tu PC o cotiza sistemas web y facturación en minutos.
                </p>
              </div>
            </div>

            <div className="mt-3.5 space-y-1 relative z-10">
              <button
                id="btn-fast-yuls"
                onClick={() => {
                  setActiveAgent('yuls');
                  handleOpenChat();
                }}
                className="w-full text-left bg-zinc-950 hover:bg-zinc-850 text-white text-[9.5px] font-mono font-bold py-2 px-3 border border-zinc-800 rounded-none transition-all flex items-center justify-between group cursor-pointer"
              >
                <span className="flex items-center gap-1.5">💻 SOPORTE TI (YULS)</span>
                <span className="text-zinc-500 group-hover:text-emerald-400 transition-colors">⚡ CHAT</span>
              </button>
              <button
                id="btn-fast-doris"
                onClick={() => {
                  setActiveAgent('doris');
                  handleOpenChat();
                }}
                className="w-full text-left bg-zinc-950 hover:bg-zinc-850 text-white text-[9.5px] font-mono font-bold py-2 px-3 border border-zinc-800 rounded-none transition-all flex items-center justify-between group cursor-pointer"
              >
                <span className="flex items-center gap-1.5">🏭 SISTEMAS / SAAS (DORIS)</span>
                <span className="text-zinc-500 group-hover:text-emerald-400 transition-colors">⚡ COTIZAR</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* WhatsApp Executive Live Interactive Panel */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="absolute bottom-18 right-0 w-85 bg-white rounded-none overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-gray-250 mb-2 flex flex-col"
          >
            {/* Header: Brand and agent switcher */}
            <div className="bg-black text-white p-4 relative">
              <div className="absolute inset-0 bg-linear-gradient(to_r, rgba(16,185,129,0.08) 0%, transparent 100%) pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-extrabold uppercase tracking-widest font-mono text-emerald-400">CENTRO DE OPERACIONES</span>
                </div>
                <button 
                  id="close-chatbox-premium"
                  onClick={() => setIsOpen(false)}
                  className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Agent selector tabs */}
              <div className="grid grid-cols-2 gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setActiveAgent('yuls')}
                  className={`flex items-center gap-2 p-2 border transition-all text-left cursor-pointer rounded-none ${
                    activeAgent === 'yuls'
                      ? 'bg-zinc-900 border-emerald-500 text-white'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  <img src={agents.yuls.avatar} className="w-7 h-7 object-cover grayscale rounded-none border border-zinc-800 shrink-0" />
                  <div className="truncate">
                    <p className="text-[9.5px] font-black uppercase font-mono tracking-wide">Yuls (TI)</p>
                    <p className="text-[8px] text-zinc-550 font-sans truncate font-semibold">Técnico & Licencias</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveAgent('doris')}
                  className={`flex items-center gap-2 p-2 border transition-all text-left cursor-pointer rounded-none ${
                    activeAgent === 'doris'
                      ? 'bg-zinc-900 border-blue-500 text-white'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  <img src={agents.doris.avatar} className="w-7 h-7 object-cover grayscale rounded-none border border-zinc-800 shrink-0" />
                  <div className="truncate">
                    <p className="text-[9.5px] font-black uppercase font-mono tracking-wide">Doris (SaaS)</p>
                    <p className="text-[8px] text-zinc-400 font-sans truncate font-semibold">Fábrica de Código</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Chat Body simulating real-time feedback */}
            <div className="p-4 bg-zinc-50 space-y-3.5 max-h-[300px] overflow-y-auto flex-1 min-h-[220px]">
              
              {/* Profile Details Notification header */}
              <div className="bg-white border border-gray-200 p-3 flex gap-2.5 items-start">
                <div className="p-1.5 border border-emerald-500 bg-emerald-50 shrink-0">
                  <ShieldCheck size={14} className="text-emerald-700" />
                </div>
                <div>
                  <p className="text-[9px] font-extrabold uppercase font-mono text-zinc-400">Canal Certificado</p>
                  <p className="text-[11px] text-slate-800 font-bold leading-tight uppercase font-display">Asistencia Inmediata TechYuls</p>
                </div>
              </div>

              {/* Message presentation with conditional typing simulator */}
              <AnimatePresence mode="wait">
                {isTyping ? (
                  <motion.div
                    key="typing-loader"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-zinc-500 font-mono text-[9.5px] p-2 bg-white border border-gray-150 inline-block rounded-none self-start"
                  >
                    <span className="inline-block shrink-0 uppercase font-black tracking-widest text-[8px] text-emerald-500">{agents[activeAgent].name} ESTÁ ESCRIBIENDO</span>
                    <div className="flex gap-0.5 items-center">
                      <span className="w-1 h-1 bg-zinc-650 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1 h-1 bg-zinc-650 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1 h-1 bg-zinc-650 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`msg-${activeAgent}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3"
                  >
                    <div className="bg-white border border-gray-200 p-3.5 text-xs text-slate-800 leading-relaxed font-sans shadow-xs relative">
                      <p className="font-semibold text-slate-900 border-b border-gray-100 pb-1.5 mb-2 flex items-center justify-between text-[11px]">
                        <span className="uppercase text-blue-600 font-bold tracking-wide">💡 {agents[activeAgent].role}</span>
                        <span className="text-[9px] font-mono text-emerald-550 font-black">{agents[activeAgent].status}</span>
                      </p>
                      {agents[activeAgent].initialMsg}
                    </div>

                    {/* Interactive Clickable pre-designed Chips */}
                    <div className="space-y-1.5">
                      <p className="text-[8.5px] font-black uppercase text-zinc-400 font-mono tracking-wider">PRESIONE UNA CONSULTA RÁPIDA:</p>
                      <div className="flex flex-col gap-1 text-left">
                        {agents[activeAgent].quickReplies.map((qText, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleQuickClick(qText)}
                            className="text-left bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 text-[10px] text-slate-700 font-bold font-sans py-2 px-3 border border-gray-200 rounded-none transition-all cursor-pointer truncate max-w-full block"
                          >
                            {qText}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Chat Box Footer input bar */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-150 flex gap-2">
              <input
                id="whatsapp-chat-input-new"
                type="text"
                placeholder="ESCRIBA SU MENSAJE..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                autoComplete="off"
                className="flex-1 text-xs uppercase border border-gray-250 bg-white px-3 py-2.5 focus:outline-none focus:border-black text-slate-950 font-bold placeholder:text-gray-400"
              />
              <button
                id="send-whatsapp-chat"
                type="submit"
                className="bg-black hover:bg-zinc-800 text-white px-4 rounded-none transition-colors shrink-0 flex items-center justify-center cursor-pointer"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main WhatsApp Pulsing Trigger Button with Multiple Rings and dynamic pill text */}
      <div className="relative flex items-center gap-3">
        {/* Decorative sliding text label to drive massive interaction */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.95 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 20 }}
              onClick={handleOpenChat}
              className="hidden md:flex items-center gap-2 bg-slate-900 border border-slate-800 text-white shadow-[0_8px_30px_rgba(0,0,0,0.6)] px-4 py-2.5 rounded-full cursor-pointer select-none relative group hover:border-emerald-500/50 transition-colors"
            >
              {/* Dynamic live glowing pulse inside the label */}
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-bounce"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest font-mono">
                ¿Ayuda con tu PC? Escríbenos ⚡
              </span>
              {/* Subtle hover spark effect */}
              <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Sparkles size={11} className="text-emerald-400 animate-bounce" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative">
          {/* Continuous premium dual concentric expanding ripples */}
          <div className="absolute -inset-2 rounded-full bg-emerald-500/25 blur-sm animate-ping opacity-60 pointer-events-none" />
          <div className="absolute -inset-1.5 rounded-full bg-emerald-400/20 blur-md animate-pulse pointer-events-none" />
          
          <motion.button
            id="whatsapp-trigger-btn"
            onClick={handleOpenChat}
            whileHover={{ scale: 1.12, rotate: 3 }}
            whileTap={{ scale: 0.93 }}
            className={`w-15 h-15 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-[0_8px_30px_rgba(16,185,129,0.35)] flex items-center justify-center transition-all duration-350 select-none relative z-10 cursor-pointer ${
              isOpen ? 'ring-4 ring-emerald-100 rotate-90 bg-emerald-700 shadow-[0_0_25px_rgba(16,185,129,0.5)]' : ''
            }`}
            title="Contactar con Operador de TechYuls"
          >
            {isOpen ? (
              <X size={26} className="text-white transform transition-transform" />
            ) : (
              <svg 
                className="w-8 h-8 fill-current text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.2)]" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.863-9.755.002-2.61-1.01-5.063-2.853-6.91C16.64 2.093 14.19 1.08 11.603 1.08c-5.442 0-9.863 4.37-9.865 9.757-.001 1.761.47 3.486 1.365 5.011L2.1 21.847l6.046-1.581-.225.132zM18.06 14.8c-.352-.176-2.083-1.03-2.404-1.147-.321-.118-.553-.176-.786.177-.232.352-.9 1.147-1.103 1.381-.202.233-.404.264-.755.088-.352-.176-1.485-.548-2.83-1.751-1.047-.935-1.754-2.091-1.96-2.443-.205-.353-.021-.544.155-.719.158-.158.352-.411.528-.617.176-.206.235-.353.352-.588.118-.235.059-.441-.03-.618-.088-.176-.786-1.897-1.077-2.599-.284-.683-.572-.591-.786-.602-.202-.01-.433-.01-.665-.01-.232 0-.61.087-.93.441-.32.352-1.22 1.191-1.22 2.91s1.252 3.38 1.428 3.616c.176.235 2.463 3.762 5.968 5.275.834.36 1.485.576 1.993.738.838.266 1.602.228 2.206.138.673-.101 2.083-.853 2.375-1.678.291-.825.291-1.531.204-1.678-.088-.147-.321-.235-.672-.411z" />
              </svg>
            )}

            {/* Glowing unread notification badge */}
            {hasUnread && !isOpen && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.25 }}
                className="absolute -top-1 -right-1 w-5.5 h-5.5 bg-rose-600 border-2 border-white rounded-full flex items-center justify-center font-mono text-[10px] font-black text-white shrink-0 shadow-lg"
              >
                1
              </motion.div>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
};
