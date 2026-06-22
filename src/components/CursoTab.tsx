import React, { useState } from 'react';
import { BookOpen, Clock, User, Award, CheckCircle2, ChevronRight, X, PlayCircle, Star } from 'lucide-react';
import { coursesData } from '../data';
import { Course, CurrencyCode, CURRENCIES } from '../types';

interface CursoTabProps {
  courses?: Course[];
  onAddToCart: (course: Course, type: 'product' | 'course') => void;
  selectedCurrency: CurrencyCode;
}

export const CursoTab: React.FC<CursoTabProps> = ({ courses = coursesData, onAddToCart, selectedCurrency }) => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // For course, always use Peruvian Soles ("de lo demas todo soles")
  const formatSolesPrice = (usdPrice: number) => {
    const converted = usdPrice * 3.75; // Rate for PEN Soles
    return `S/. ${converted.toFixed(2)}`;
  };

  const handleOpenDetailModal = (course: Course) => {
    setSelectedCourse(course);
  };

  const handleCloseDetailModal = () => {
    setSelectedCourse(null);
  };

  const handleAddFromModal = () => {
    if (selectedCourse) {
      onAddToCart(selectedCourse, 'course');
      setSelectedCourse(null);
    }
  };

  return (
    <div id="cursos-tab-root" className="space-y-12 pb-12 font-sans text-slate-800">
      
      {/* 1. Header Hero Panel */}
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-10">
        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.3em] font-display block mb-1">
          FORMACIÓN COMPLEMENTARIA
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-950 uppercase tracking-tight font-display leading-[1.1]">
          CURSOS DE SOPORTE Y SISTEMAS
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
          Capacítate con instructores calificados que enseñan con casos reales. Aprende desde ensamblaje físico hasta optimizaciones de software complejas para armar tu propio negocio.
        </p>
      </section>

      {/* 2. Platform Value Propositions Ribbon */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-gray-50 border border-gray-100 p-6 rounded-none">
          <div className="flex gap-4 items-start text-left">
            <div className="p-3 bg-white border border-gray-100 text-black rounded-none shrink-0">
              <Award size={16} className="text-blue-600" />
            </div>
            <div>
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-955 font-display">Certificación Oficial</h4>
              <p className="text-[11px] text-gray-400 mt-1 leading-normal font-sans">
                Recibe un diploma digital acreditado por TechYuls al resolver el proyecto final.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start text-left">
            <div className="p-3 bg-white border border-gray-100 text-black rounded-none shrink-0">
              <PlayCircle size={16} className="text-blue-600" />
            </div>
            <div>
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-955 font-display">Acceso de por vida</h4>
              <p className="text-[11px] text-gray-400 mt-1 leading-normal font-sans">
                Estudia a tu propio ritmo. Clases grabadas de alta definición con material complementario.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start text-left">
            <div className="p-3 bg-white border border-gray-100 text-black rounded-none shrink-0">
              <User size={16} className="text-blue-600" />
            </div>
            <div>
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-955 font-display">Soporte Directo</h4>
              <p className="text-[11px] text-gray-400 mt-1 leading-normal font-sans">
                Resuelve dudas en nuestra comunidad exclusiva de alumnos y sesiones en directo o WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. List of Available Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((c) => {
          return (
            <div 
              key={c.id}
              className="bg-white rounded-none border border-gray-100 overflow-hidden flex flex-col justify-between hover:border-gray-300 transition-colors duration-200"
            >
              <div className="relative bg-gray-50 aspect-[4/3] flex items-center justify-center overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => handleOpenDetailModal(c)}
                />
                <span className="absolute top-3 left-3 bg-black text-white text-[9px] font-black tracking-widest uppercase py-1 px-2.5">
                  NIVEL: {c.level}
                </span>
                <span className="absolute bottom-3 right-3 bg-white border border-gray-200 text-slate-955 text-[9px] font-bold tracking-widest uppercase py-1 px-2.5 flex items-center gap-1 font-mono">
                  <Clock size={11} /> {c.duration}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-1.5 text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-2 font-mono">
                    <BookOpen size={11} /> {c.lessons} LECCIONES CON ACCESO ILIMITADO
                  </div>
                  
                  <h3 
                    onClick={() => handleOpenDetailModal(c)}
                    className="font-extrabold text-base text-slate-955 hover:text-blue-600 transition-colors cursor-pointer block leading-snug uppercase tracking-tight font-display"
                  >
                    {c.name}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 mt-2 leading-relaxed">
                    {c.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-gray-55 flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span className="flex items-center gap-1 text-slate-500 text-[11px]">
                      <User size={13} className="text-blue-600" /> Instructor: {c.teacher}
                    </span>
                    <span className="text-[9px] bg-slate-100 px-2 py-0.5 rounded-none font-bold uppercase tracking-widest text-slate-500 font-mono">Certificado</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline gap-1.5 border-t border-gray-50 pt-4 mb-4">
                    <span className="text-xl font-black text-slate-955 font-display">{formatSolesPrice(c.price)}</span>
                    {c.originalPrice && (
                      <span className="text-xs text-gray-400 line-through font-mono">{formatSolesPrice(c.originalPrice)}</span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      id={`course-detail-${c.id}`}
                      onClick={() => handleOpenDetailModal(c)}
                      className="border border-gray-200 hover:border-black text-slate-955 font-bold text-[9px] uppercase tracking-widest py-3 rounded-none transition-colors cursor-pointer text-center"
                    >
                      Ver Temario
                    </button>
                    <button
                      id={`course-buy-${c.id}`}
                      onClick={() => onAddToCart(c, 'course')}
                      className="bg-black hover:bg-blue-600 text-white font-bold text-[9px] uppercase tracking-widest py-3 rounded-none transition-colors cursor-pointer text-center"
                    >
                      Llevar Curso 🎓
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* 4. Course Details Dynamic Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs font-sans">
          <div className="bg-white rounded-none overflow-hidden shadow-2xl max-w-2xl w-full border border-gray-200 animate-in fade-in zoom-in-95 duration-150 flex flex-col md:flex-row max-h-[90vh] md:max-h-none text-slate-800">
            
            {/* Left Image column */}
            <div className="md:w-1/2 relative bg-gray-100 shrink-0">
              <img
                src={selectedCourse.image}
                alt={selectedCourse.name}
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
              
              {/* Close desktop */}
              <div className="hidden md:flex justify-end mb-1">
                <button
                  onClick={handleCloseDetailModal}
                  className="p-1.5 hover:bg-gray-50 border border-transparent hover:border-gray-200 text-gray-400 hover:text-black transition-colors cursor-pointer rounded-none"
                >
                  <X size={16} />
                </button>
              </div>

              <div>
                <span className="text-[9px] font-extrabold uppercase tracking-widest bg-blue-50 text-blue-600 px-2.5 py-1 rounded-none border border-blue-100">
                  {selectedCourse.level} | {selectedCourse.duration}
                </span>

                <h3 className="text-xl font-black text-slate-955 mt-3 block leading-snug uppercase tracking-tight font-display">
                  {selectedCourse.name}
                </h3>

                <p className="text-xs text-gray-500 mt-2.5 leading-relaxed">
                  {selectedCourse.description}
                </p>

                {/* Micro syllabus lists */}
                {selectedCourse.curriculum && (
                  <div className="mt-4 space-y-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Temario Curricular:</span>
                    <ul className="space-y-1.5 max-h-[120px] overflow-y-auto pr-1">
                      {selectedCourse.curriculum.map((item, idx) => (
                        <li key={idx} className="text-xs text-slate-600 flex items-start gap-1.5 leading-relaxed">
                          <CheckCircle2 size={13} className="text-blue-600 shrink-0 mt-0.5" />
                          <span>Módulo {idx + 1}: {item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Purchase triggers */}
              <div className="pt-4 border-t border-gray-150 mt-5 space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider font-mono">Matrícula Completa (Soles)</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-slate-955 font-display">{formatSolesPrice(selectedCourse.price)}</span>
                    {selectedCourse.originalPrice && (
                      <span className="text-xs text-gray-400 line-through font-mono">{formatSolesPrice(selectedCourse.originalPrice)}</span>
                    )}
                  </div>
                </div>

                <button
                  id="confirm-course-add"
                  onClick={handleAddFromModal}
                  className="w-full bg-black hover:bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest py-3 rounded-none transition-colors cursor-pointer text-center"
                >
                  Inscribirse & Agregar al carrito 🎓
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
