import React from 'react';
import { Target, Eye, ShieldCheck, Heart, Users, Laptop, Globe, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export const NosotrosTab: React.FC = () => {
  return (
    <div id="nosotros-section-wrapper" className="space-y-16 pb-12 font-sans text-slate-800">
      
      {/* 1. Header Hero section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto space-y-4 pt-10 px-4"
      >
        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] font-display block mb-1">
          NUESTRA TRAYECTORIA
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight font-display leading-[1.1]">
          ¿QUIÉNES SOMOS?
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
          En <strong>TechYuls</strong>, transformamos computadoras lentas en máquinas altamente eficientes y proveemos licenciamiento de software definitivo. Creemos firmemente que no necesitas gastar fortunas para obtener un rendimiento óptimo.
        </p>
      </motion.section>

      {/* 2. Visual presentation and story */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Techyul brand image column */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 relative bg-gray-50 border border-gray-100 p-2 rounded-none"
        >
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600"
            alt="Equipo TechYuls de Trabajo"
            referrerPolicy="no-referrer"
            className="w-full h-80 object-cover rounded-none filter grayscale hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>

        {/* Narrative columns (7 cols) */}
        <motion.div 
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 uppercase tracking-tight font-display leading-[1.2]">
            Nuestra Filosofía de Trabajo
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            TechYuls nació con la misión de combatir la obsolescencia programada y los altos costos del licenciamiento informático. Nos dimos cuenta de que miles de estudiantes, emprendedores y oficinas operan con computadoras antiguas o de gama baja que sufren de lentitud extrema por culpa de sistemas operativos inflados, sin optimizar.
          </p>
          <p className="text-sm text-slate-500 leading-relaxed">
            Nuestra solución es quirúrgica: analizamos el hardware, removemos el software innecesario y configuramos un <strong>Windows Liviano original</strong>. Sumamos a esto accesorios de repotenciación clave (como discos SSD y memorias RAM), logrando resultados espectaculares y extendiendo la vida productiva de los ordenadores.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100">
            <div className="flex gap-2.5 items-start">
              <div className="p-3 bg-gray-100 text-black rounded-none shrink-0 border border-gray-200">
                <Globe size={14} className="text-blue-600" />
              </div>
              <div>
                <span className="font-extrabold text-[10px] uppercase tracking-wider text-slate-950 block">Identidad Global</span>
                <span className="text-[11px] text-gray-400">Operando en www.techyuls.com para el mundo.</span>
              </div>
            </div>

            <div className="flex gap-2.5 items-start">
              <div className="p-3 bg-gray-100 text-black rounded-none shrink-0 border border-gray-200">
                <Mail size={14} className="text-blue-600" />
              </div>
              <div>
                <span className="font-extrabold text-[10px] uppercase tracking-wider text-slate-950 block">Soporte Directo</span>
                <span className="text-[11px] text-gray-400">Escríbenos a techyuls@gmail.com</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. Mission and Vision Cards */}
      <section className="bg-gray-50/50 border-y border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="bg-white rounded-none p-8 border border-gray-150 relative overflow-hidden transition-all duration-200"
          >
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center font-bold text-[10px] uppercase font-mono mb-6">
              M1
            </div>
            <h3 className="text-lg font-black text-slate-950 uppercase tracking-tight font-display mb-3">Nuestra Misión</h3>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              Brindar soluciones integrales de software original, repuestos de alta rotación y optimización profunda de ordenadores de gama baja a precios democráticos. Nos esforzamos por educar técnicamente a los usuarios e integrar sistemas "Windows Livianos" altamente eficientes y seguros, acelerando el desarrollo digital de nuestros clientes.
            </p>
          </motion.div>

          {/* Vision Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            whileHover={{ y: -4 }}
            className="bg-white rounded-none p-8 border border-gray-150 relative overflow-hidden transition-all duration-200"
          >
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center font-bold text-[10px] uppercase font-mono mb-6">
              V2
            </div>
            <h3 className="text-lg font-black text-slate-950 uppercase tracking-tight font-display mb-3">Nuestra Visión</h3>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              Ser reconocidos como el portal tecnológico líder en soporte remoto y e-commerce de componentes computacionales en el mercado hispanohablante. Buscamos posicionarnos como la marca de referencia para revivir equipos tecnológicos de oficina y hogar, reduciendo la contaminación por residuos electrónicos mediante la reutilización inteligente de hardware.
            </p>
          </motion.div>

        </div>
      </section>

      {/* 4. Core Values Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto space-y-3"
        >
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] block mb-1">CULTURA EMPRESARIAL</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 uppercase tracking-tight font-display">Nuestros Valores Fundamentales</h2>
          <p className="text-xs sm:text-sm text-gray-400">Pilares éticos sobre los cuales construimos la reputación y confianza de TechYuls.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {[
            {
              num: '01',
              title: 'Transparencia',
              desc: 'Sin sorpresas ni cargos ocultos. Explicamos claramente las causas de lentitud y las alternativas de solución recomendadas.'
            },
            {
              num: '02',
              title: 'Compromiso Social',
              desc: 'Ayudamos a extender la vida útil de equipos modestos, permitiendo a estudiantes y profesionales trabajar dinámicamente.'
            },
            {
              num: '03',
              title: 'Especialización',
              desc: 'Capacitación constante en sistemas operativos libres de telemetría basura, optimizaciones y ciberseguridad.'
            },
            {
              num: '04',
              title: 'Calidad Perpetua',
              desc: 'Todas nuestras licencias compradas en TechYuls garantizan validez perpetua y atención prioritaria inmediata.'
            }
          ].map((val, i) => (
            <motion.div 
              key={val.num}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white p-6 rounded-none border border-gray-150 hover:border-gray-300 transition-all shadow-xs cursor-default"
            >
              <div className="w-10 h-10 bg-gray-50 text-slate-900 border border-gray-150 flex items-center justify-center mb-4 font-bold text-xs">
                {val.num}
              </div>
              <h4 className="font-extrabold text-sm text-slate-950 uppercase tracking-tight font-display">{val.title}</h4>
              <p className="text-xs text-gray-450 mt-2 leading-relaxed font-medium">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};
