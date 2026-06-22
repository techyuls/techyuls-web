import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowRight, 
  MessageSquareCode, 
  CreditCard, 
  Sparkles, 
  QrCode, 
  CheckCircle, 
  AlertCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, CurrencyCode, CURRENCIES } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (id: string, newQty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  onNavigateToShop: () => void;
  onCompleteCheckout: (customerName: string, phone: string, email: string, paymentMethod: 'Yape / Plin' | 'Transferencia' | 'PayPal' | 'Tarjeta de Crédito') => void;
  selectedCurrency: CurrencyCode;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  removeFromCart,
  clearCart,
  onNavigateToShop,
  onCompleteCheckout,
  selectedCurrency
}) => {
  const currencyConfig = CURRENCIES.find(c => c.code === selectedCurrency) || CURRENCIES[0];

  const getConvertedPrice = (usdPrice: number) => {
    return usdPrice * currencyConfig.rateFromUSD;
  };

  const getFormattedPrice = (usdPrice: number) => {
    const converted = getConvertedPrice(usdPrice);
    return `${currencyConfig.symbol}${converted.toFixed(2)}`;
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Group items by type
  const productItems = cart.filter(item => item.type === 'product');
  const courseItems = cart.filter(item => item.type === 'course');

  // Multi-step internal checkout state
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [payMethod, setPayMethod] = useState<'Yape / Plin' | 'Transferencia' | 'PayPal' | 'Tarjeta de Crédito'>('Tarjeta de Crédito');
  
  // Simulated Card fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardExp, setCardExp] = useState('');
  
  // Form submission handling
  const handleProceedToPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName || !custPhone) {
      alert('Por favor ingresa nombre y teléfono para procesar la entrega.');
      return;
    }

    // Call checkout trigger
    onCompleteCheckout(custName, custPhone, custEmail || 'cliente-web@gmail.com', payMethod);
    
    // Reset internal drawer state
    setShowCheckoutForm(false);
    setCustName('');
    setCustPhone('');
    setCustEmail('');
    setCardNumber('');
    setCardCvv('');
    setCardExp('');
    onClose();
  };

  // Format WhatsApp message
  const handleCheckoutWhatsApp = () => {
    if (cart.length === 0) return;

    let text = '🛒 *NUEVO PEDIDO DE TECHYULS.COM* 🛒\n';
    text += '=================================\n';
    text += '¡Hola TechYuls! Deseo realizar el pago de los siguientes servicios/productos de la web:\n\n';

    if (productItems.length > 0) {
      text += '📦 *PRODUCTOS & LICENCIAS:*\n';
      productItems.forEach(item => {
        text += `- ${item.quantity}x ${item.name} (${getFormattedPrice(item.price)} c/u) = ${getFormattedPrice(item.price * item.quantity)}\n`;
      });
      text += '\n';
    }

    if (courseItems.length > 0) {
      text += '🎓 *CURSOS MATRICULADOS:*\n';
      courseItems.forEach(item => {
        text += `- ${item.quantity}x ${item.name} (${getFormattedPrice(item.price)} c/u) = ${getFormattedPrice(item.price * item.quantity)}\n`;
      });
      text += '\n';
    }

    text += '=================================\n';
    text += `💵 *TOTAL A PAGAR:* ${getFormattedPrice(total)} (${selectedCurrency})\n\n`;
    text += '🤝 *Asistencia:* Por favor indíqueme los métodos de pago disponibles (Transferencia, Pago Móvil, PayPal o Tarjeta) para validar mi orden.\n';
    text += '¡Muchas gracias!';

    const encodedText = encodeURIComponent(text);
    window.open(`https://api.whatsapp.com/send?phone=51900000000&text=${encodedText}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-xs"
          />

          {/* Drawer Body */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white border-l border-gray-205 shadow-2xl z-50 flex flex-col font-sans text-slate-850"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-150 flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-black text-white rounded-none">
                  <ShoppingBag size={18} />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-955 font-display">
                    {showCheckoutForm ? 'Fila de Pago' : 'Mi Carrito'}
                  </h3>
                  <span className="text-[11px] text-gray-500 font-mono">
                    ({totalItems} {totalItems === 1 ? 'ítem' : 'ítems'} seleccionados)
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowCheckoutForm(false);
                  onClose();
                }}
                className="p-1.5 hover:bg-gray-100 text-gray-400 hover:text-black transition-colors cursor-pointer rounded-none"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-14 h-14 border border-dashed border-gray-300 text-gray-400 flex items-center justify-center rounded-none">
                    <ShoppingBag size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-widest text-slate-955 font-mono">Tu carrito está vacío</h4>
                    <p className="text-xs text-gray-400 mt-2 max-w-xs font-sans leading-relaxed">
                      ¿Aún no te decides? Añade licencias permanentes, cursos de soporte técnico y capacitaciones u optimizaciones de Windows.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      onNavigateToShop();
                    }}
                    className="px-5 py-3 bg-black hover:bg-slate-800 text-white font-bold text-[10px] uppercase tracking-widest rounded-none transition-colors cursor-pointer font-mono"
                  >
                    Explorar Tienda
                  </button>
                </div>
              ) : showCheckoutForm ? (
                
                /* PAYMENT / CHECKOUT FORM VIEW */
                <form onSubmit={handleProceedToPurchase} className="space-y-4 text-left">
                  <div className="p-3 bg-blue-50 text-blue-800 text-[11px] font-medium leading-relaxed font-sans border border-blue-100 flex gap-2">
                    <Sparkles size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>¡Despacho Automatizado!</strong> Completa tu pago simulado aquí para descontar stock e inscribirte directamente en nuestro log de clientes.
                    </div>
                  </div>

                  {/* Customer details */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">1. DATOS DE ENTREGA</h4>
                    
                    <div>
                      <label className="text-[9px] text-gray-500 font-bold uppercase tracking-widest font-mono block mb-1">Nombre Completo</label>
                      <input
                        type="text"
                        placeholder="Ej. Juan Carlos Yuls"
                        value={custName}
                        onChange={(e) => setCustName(e.target.value)}
                        className="w-full text-xs font-bold uppercase border border-gray-300 px-3 py-2.5 bg-white text-slate-950 focus:outline-none focus:border-black"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[9px] text-gray-500 font-bold uppercase tracking-widest font-mono block mb-1">WhatsApp / Celular</label>
                        <input
                          type="text"
                          placeholder="Ej. +51 900000000"
                          value={custPhone}
                          onChange={(e) => setCustPhone(e.target.value)}
                          className="w-full text-xs font-semibold border border-gray-300 px-3 py-2.5 bg-white text-slate-950"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-gray-500 font-bold uppercase tracking-widest font-mono block mb-1">Correo Electrónico</label>
                        <input
                          type="email"
                          placeholder="personal@gmail.com"
                          value={custEmail}
                          onChange={(e) => setCustEmail(e.target.value)}
                          className="w-full text-xs font-semibold border border-gray-300 px-3 py-2.5 bg-white text-slate-950"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment selector */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">2. MÉTODO DE PAGO ELECTRÓNICO</h4>
                    
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'Tarjeta de Crédito', label: '💳 Tarjeta', sub: 'Pasarela Segura' },
                        { id: 'Yape / Plin', label: '📱 Yape / Plin', sub: 'Pago Móvil direct' },
                        { id: 'Transferencia', label: '🏦 Transferencia', sub: 'Cuentas BCP / BBVA' },
                        { id: 'PayPal', label: '🌐 PayPal / USD', sub: 'Internacional' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setPayMethod(item.id as any)}
                          className={`p-3 text-left border rounded-none transition-all cursor-pointer ${
                            payMethod === item.id 
                              ? 'border-black bg-slate-950 text-white shadow-xs' 
                              : 'border-gray-200 bg-white text-slate-800'
                          }`}
                        >
                          <div className="font-extrabold text-[11px] uppercase tracking-wider font-mono">{item.label}</div>
                          <div className={`text-[9px] mt-0.5 ${payMethod === item.id ? 'text-gray-400' : 'text-gray-400'}`}>{item.sub}</div>
                        </button>
                      ))}
                    </div>

                    {/* Conditional Payment Sub-forms */}
                    <AnimatePresence mode="wait">
                      {payMethod === 'Tarjeta de Crédito' && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="p-4 bg-gray-50 border border-gray-200 space-y-3"
                        >
                          <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 font-mono mb-1">
                            <span>MÓDULO DE VALIDACIÓN VISA/MC</span>
                            <span className="text-emerald-600">MODO PRUEBA ACTIVO</span>
                          </div>
                          <div>
                            <label className="text-[9px] text-gray-400 uppercase tracking-wider block font-mono mb-1 font-bold">Número de Tarjeta</label>
                            <input
                              type="text"
                              value={cardNumber}
                              placeholder="4242 4242 4242 4242"
                              onChange={(e) => setCardNumber(e.target.value.replace(/[^0-9 ]/g, ''))}
                              className="w-full text-xs font-mono font-bold bg-white text-black p-2 border border-gray-300"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[9px] text-gray-400 uppercase tracking-wider block font-mono mb-1 font-bold">Vencimiento</label>
                              <input
                                type="text"
                                value={cardExp}
                                placeholder="MM/AA"
                                onChange={(e) => setCardExp(e.target.value)}
                                className="w-full text-xs font-mono font-bold bg-white text-black p-2 border border-gray-300"
                              />
                            </div>
                            <div>
                              <label className="text-[9px] text-gray-400 uppercase tracking-wider block font-mono mb-1 font-bold">CVC / CVV</label>
                              <input
                                type="password"
                                value={cardCvv}
                                placeholder="***"
                                maxLength={4}
                                onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                                className="w-full text-xs font-mono font-bold bg-white text-black p-2 border border-gray-300"
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {payMethod === 'Yape / Plin' && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 bg-gray-50 border border-emerald-200 text-center flex flex-col items-center justify-center space-y-2"
                        >
                          <QrCode size={40} className="text-emerald-700" />
                          <div className="text-xs text-slate-900 font-extrabold uppercase font-mono">TITULAR: TECHYULS DIGITAL</div>
                          <div className="text-[10px] text-slate-500 font-bold leading-relaxed font-sans max-w-xs">
                            Escanea o transfiere al número de asistencia oficial: <strong>+51 900 000 000</strong>. Tu orden se cargará aprobada.
                          </div>
                        </motion.div>
                      )}

                      {payMethod === 'Transferencia' && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 bg-gray-50 border border-gray-250 text-left space-y-1.5 font-mono text-[10px]"
                        >
                          <div className="font-bold text-slate-900 uppercase">CUENTAS BANCO CENTRAL:</div>
                          <div>🏦 BCP SOLES: 191-4930214-5-90</div>
                          <div>CC: 002-191-493021459031</div>
                          <div className="pt-2 text-gray-500">
                            Envía tu comprobante de transferencia al finalizar de forma directa para validar la entrega.
                          </div>
                        </motion.div>
                      )}

                      {payMethod === 'PayPal' && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 bg-gray-50 border border-indigo-200 text-center py-5 space-y-1"
                        >
                          <div className="text-[11px] font-bold text-indigo-805 uppercase font-mono">MÓDULO PAYPAL EXPRESS RECIPIENT</div>
                          <p className="text-[10px] text-gray-500 leading-relaxed font-sans">
                            Redirigiendo de manera segura a paypal.me/techyuls despues de confirmar el botón de envío.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-4 space-y-2">
                    <button
                      id="checkout-complete-submit"
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 px-4 rounded-none shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer text-xs uppercase tracking-widest font-mono"
                    >
                      <span>Procesar Pago Simulado (${total} USD) ⚡</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCheckoutForm(false)}
                      className="w-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-400 hover:text-black text-[9px] font-bold uppercase tracking-widest py-2 rounded-none transition-colors cursor-pointer font-mono"
                    >
                      Volver a la Lista del Carrito
                    </button>
                  </div>
                </form>

              ) : (
                
                /* SHOPPING CART LIST VIEW */
                <div className="space-y-6">
                  {/* Products Section */}
                  {productItems.length > 0 && (
                    <div>
                      <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-3.5 flex items-center gap-1.5 font-mono">
                        📦 Productos, Licencias y Cuentas
                      </h4>
                      <div className="divide-y divide-gray-150 border border-gray-150 rounded-none overflow-hidden space-y-0 bg-white">
                        {productItems.map((item) => (
                          <div key={item.id} className="flex gap-4 p-4 bg-white hover:bg-gray-50/50 transition-colors">
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="w-14 h-14 object-cover bg-gray-50 shrink-0 border border-gray-200 rounded-none"
                            />
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <h5 className="font-extrabold text-xs text-slate-950 uppercase tracking-tight font-display line-clamp-1 block">
                                  {item.name}
                                </h5>
                                <p className="text-[11px] text-slate-500 font-bold font-mono mt-0.5">
                                  {getFormattedPrice(item.price)}
                                </p>
                              </div>
                              
                              {/* Controls */}
                              <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
                                <div className="flex items-center border border-gray-200 rounded-none bg-gray-50 p-0.5">
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="p-1 hover:bg-white text-gray-700 transition-colors"
                                  >
                                    <Minus size={9} />
                                  </button>
                                  <span className="px-2 text-xs font-semibold font-mono text-black">{item.quantity}</span>
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="p-1 hover:bg-white text-gray-700 transition-colors"
                                  >
                                    <Plus size={9} />
                                  </button>
                                </div>
                                <button
                                  onClick={() => removeFromCart(item.id)}
                                  className="text-gray-400 hover:text-red-600 p-1 rounded-none transition-colors cursor-pointer"
                                  title="Quitar"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Courses Section */}
                  {courseItems.length > 0 && (
                    <div>
                      <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-3.5 flex items-center gap-1.5 font-mono">
                        🎓 Cursos Especializados
                      </h4>
                      <div className="divide-y divide-gray-150 border border-gray-150 rounded-none overflow-hidden space-y-0 bg-white">
                        {courseItems.map((item) => (
                          <div key={item.id} className="flex gap-4 p-4 bg-white hover:bg-gray-50/50 transition-colors">
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="w-14 h-14 object-cover bg-gray-50 shrink-0 border border-gray-200 rounded-none"
                            />
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <h5 className="font-extrabold text-xs text-slate-955 uppercase tracking-tight font-display line-clamp-1 block">
                                  {item.name}
                                </h5>
                                <p className="text-[11px] text-slate-500 font-bold font-mono mt-0.5">
                                  {getFormattedPrice(item.price)}
                                </p>
                              </div>

                              {/* Controls */}
                              <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
                                <div className="flex items-center border border-gray-200 rounded-none bg-gray-50 p-0.5">
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="p-1 hover:bg-white text-gray-700 transition-colors"
                                  >
                                    <Minus size={9} />
                                  </button>
                                  <span className="px-2 text-xs font-semibold font-mono text-black">{item.quantity}</span>
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="p-1 hover:bg-white text-gray-700 transition-colors"
                                  >
                                    <Plus size={9} />
                                  </button>
                                </div>
                                <button
                                  onClick={() => removeFromCart(item.id)}
                                  className="text-gray-400 hover:text-red-600 p-1 rounded-none transition-colors cursor-pointer"
                                  title="Quitar"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer Summary & Checkout Actions */}
            {cart.length > 0 && !showCheckoutForm && (
              <div className="border-t border-gray-250 p-6 bg-gray-50 space-y-4">
                <div className="space-y-1.5 font-sans">
                  <div className="flex justify-between items-center text-xs text-gray-500 font-medium font-mono">
                    <span>Subtotal</span>
                    <span>{getFormattedPrice(total)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-800 font-semibold font-mono">
                    <span>Soporte e Instalación</span>
                    <span className="text-[9px] bg-black text-white px-1.5 py-0.5 uppercase tracking-wide">¡GRATIS!</span>
                  </div>
                  <div className="border-t border-gray-200 my-2.5 pt-2.5 flex justify-between items-center text-slate-950">
                    <span className="font-extrabold text-xs uppercase tracking-wider font-mono">Monto Total</span>
                    <span className="font-black font-display text-lg text-slate-955">{getFormattedPrice(total)}</span>
                  </div>
                </div>

                <div className="space-y-2 pt-1 font-semibold leading-relaxed">
                  <button
                    onClick={() => setShowCheckoutForm(true)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-none shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer text-xs uppercase tracking-widest font-mono"
                  >
                    <span>Pagar con Pasarela TechYuls 🚀</span>
                    <ArrowRight size={14} />
                  </button>

                  <button
                    id="checkout-whatsapp-cart"
                    onClick={handleCheckoutWhatsApp}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 px-4 rounded-none shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer text-xs uppercase tracking-widest font-mono"
                  >
                    <span>Comprar por WhatsApp ⚡</span>
                    <MessageSquareCode size={14} />
                  </button>

                  <button
                    onClick={clearCart}
                    className="w-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-400 hover:text-black text-[10px] font-bold uppercase tracking-widest py-2.5 rounded-none transition-colors cursor-pointer font-mono"
                  >
                    Vaciar todo el carrito
                  </button>
                </div>
                
                <div className="text-[9px] text-gray-400 text-center flex items-center justify-center gap-1 mt-2 font-mono uppercase tracking-wider">
                  <CreditCard size={12} className="text-gray-400" />
                  Soporta Tarjetas locales, PayPal o transferencias directas.
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
