import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

interface ContactoTabProps {
  whatsappNumber?: string;
}

export const ContactoTab: React.FC<ContactoTabProps> = ({ whatsappNumber = '51975950280' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    pcBrand: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Simulate database insertion or REST API call
    setFormSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: '',
      pcBrand: ''
    });

    setTimeout(() => {
      setFormSubmitted(false);
    }, 6000);
  };

  // Immediate WhatsApp direct message using the form inputs!
  const handleDirectWhatsAppContact = () => {
    let text = '💬 *CONSULTA DESDE LA WEB TECHYULS.COM* 💬\n';
    text += '=================================\n';
    text += `👤 *Nombre:* ${formData.name || '(Por definir)'}\n`;
    text += `📡 *Teléfono:* ${formData.phone || '(Por definir)'}\n`;
    if (formData.email) text += `📧 *Mail:* ${formData.email}\n`;
    if (formData.pcBrand) text += `💻 *Mi PC es:* ${formData.pcBrand}\n`;
    if (formData.message) text += `📝 *Consulta:* ${formData.message}\n`;
    text += '=================================\n';
    text += 'Por favor, indíquenme cómo proceder para cotizar o agendar soporte. ¡Gracias!';

    const encodedText = encodeURIComponent(text);
    const cleanNumber = whatsappNumber.replace(/\D/g, '');
    window.open(`https://api.whatsapp.com/send?phone=${cleanNumber}&text=${encodedText}`, '_blank');
  };

  return (
    <div id="contact-tab-root" className="space-y-16 pb-12 font-sans text-slate-800">
      
      {/* 1. Header Hero Panel */}
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-10">
        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] font-display block mb-1">
          CANALES DE CONTACTO
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight font-display leading-[1.1]">
          ESTAMOS PARA AYUDARTE
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
          ¿Tienes dudas sobre una licencia, curso o la optimización de tu PC modesta? Escríbenos por correo, envíanos el formulario o chatea de inmediato de manera directa con un técnico de guardia.
        </p>
      </section>

      {/* 2. Structured Contact details Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Left Information columns (5 cols) */}
        <div className="lg:col-span-5 space-y-8 text-left">
          <div className="bg-black text-white p-8 rounded-none border border-gray-800 relative overflow-hidden">
            
            <div className="relative z-15 space-y-6">
              <div className="flex flex-col border-b border-gray-800 pb-5">
                <span className="text-xl font-black text-white uppercase tracking-tight font-display">TechYuls</span>
                <span className="text-[10px] text-gray-400 mt-1 uppercase font-semibold font-mono tracking-wider">WWW.TECHYULS.COM</span>
              </div>

              <div className="space-y-5">
                <div className="flex gap-3.5 items-start">
                  <MapPin className="text-blue-500 mt-0.5 shrink-0" size={16} />
                  <div>
                    <span className="font-extrabold text-[10px] text-white uppercase tracking-wider block font-mono">Atención General</span>
                    <span className="text-xs text-gray-400">Presencial bajo agenda previa o Remoto global.</span>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <Phone className="text-blue-500 mt-0.5 shrink-0" size={16} />
                  <div>
                    <span className="font-extrabold text-[10px] text-white uppercase tracking-wider block font-mono">WhatsApp Central</span>
                    <span className="text-xs text-gray-400 font-mono">+{whatsappNumber}</span>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <Mail className="text-blue-500 mt-0.5 shrink-0" size={16} />
                  <div>
                    <span className="font-extrabold text-[10px] text-white uppercase tracking-wider block font-mono">Soporte Corporativo</span>
                    <span className="text-xs text-gray-400 font-mono">techyuls@gmail.com</span>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <Clock className="text-blue-500 mt-0.5 shrink-0" size={16} />
                  <div>
                    <span className="font-extrabold text-[10px] text-white uppercase tracking-wider block font-mono">Horas Laborables</span>
                    <span className="text-xs text-gray-400">Lunes a Sábado: 08:30 AM - 07:30 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-none border border-gray-150 text-xs">
            <span className="font-bold text-slate-950 uppercase tracking-widest block font-mono mb-2">
              💡 RECOMENDACIÓN PREMIUM
            </span>
            <p className="text-gray-400 leading-relaxed font-sans">
              Si tu equipo está excesivamente lento, indícanos cuánta Memoria RAM tiene instalada o el modelo de procesador cuando nos contactes por el chat. Esto acelerará tu diagnóstico de forma inmediata.
            </p>
          </div>
        </div>

        {/* Right Contact form panel (7 cols) */}
        <div className="lg:col-span-7 bg-white p-8 rounded-none border border-gray-250 relative">
          
          <div className="text-left mb-6 border-b border-gray-100 pb-4">
            <h3 className="text-lg font-black text-slate-950 uppercase tracking-tight font-display">FORMULARIO DE SOPORTE</h3>
            <p className="text-xs text-gray-500 font-serif italic">Te responderemos en un plazo máximo de 2 horas</p>
          </div>

          {formSubmitted && (
            <div className={`bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-none p-4 mb-6 flex items-start gap-2.5 animate-in fade-in duration-200`}>
              <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={16} />
              <div>
                <p className="font-bold text-xs uppercase tracking-wider">¡MENSAJE ENVIADO CON ÉXITO!</p>
                <p className="text-[11px] text-emerald-700 leading-relaxed mt-1">
                  Gracias por escribirnos. Uno de nuestros técnicos especializados se pondrá en contacto contigo de forma expedita.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 font-mono">Tu Nombre Completo *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="EJ. JUAN DE LA CRUZ"
                  className="w-full text-xs uppercase tracking-wider border border-gray-250 bg-white focus:outline-none focus:border-black rounded-none px-3 py-3 text-slate-950 font-semibold"
                />
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 font-mono">Número de WhatsApp *</label>
                <input
                  type="text"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="EJ. +51 987654321"
                  className="w-full text-xs uppercase tracking-wider border border-gray-250 bg-white focus:outline-none focus:border-black rounded-none px-3 py-3 text-slate-950 font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 font-mono">Correo Electrónico</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="EJ. CLIENTE@GMAIL.COM"
                  className="w-full text-xs uppercase tracking-wider border border-gray-250 bg-white focus:outline-none focus:border-black rounded-none px-3 py-3 text-slate-950 font-semibold"
                />
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 font-mono">Marca/Modelo de tu PC</label>
                <input
                  type="text"
                  name="pcBrand"
                  value={formData.pcBrand}
                  onChange={handleInputChange}
                  placeholder="EJ. HP INTEL CORE I3 CON 4GB RAM"
                  className="w-full text-xs uppercase tracking-wider border border-gray-250 bg-white focus:outline-none focus:border-black rounded-none px-3 py-3 text-slate-950 font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 font-mono">¿Qué problema tiene tu PC? *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                placeholder="Por favor indícanos detalladamente qué necesitas (ej. activar Windows, cotizar un antivirus, limpiar PC lenta, etc.)"
                rows={4}
                className="w-full text-xs border border-gray-250 bg-white focus:outline-none focus:border-black rounded-none px-3 py-3 text-slate-950 font-semibold"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button
                id="submit-classic-form"
                type="submit"
                className="flex-1 bg-black hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-none shadow-sm transition-colors text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5 cursor-pointer font-mono"
              >
                <Send size={12} /> Enviar Consulta
              </button>
              
              <button
                id="submit-whatsapp-direct"
                type="button"
                onClick={handleDirectWhatsAppContact}
                className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 px-4 rounded-none shadow-sm transition-colors text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5 cursor-pointer font-mono"
              >
                <MessageSquare size={12} /> WhatsApp Directo ⚡
              </button>
            </div>
          </form>

        </div>
      </section>

    </div>
  );
};
