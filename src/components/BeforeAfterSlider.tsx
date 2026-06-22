import React, { useState } from 'react';
import { Zap, Play, CircleAlert, ToggleLeft, Activity, Timer, Cpu, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const BeforeAfterSlider: React.FC = () => {
  const [optimizerLevel, setOptimizerLevel] = useState<number>(50); // 0 corresponds to raw "Antes", 100 to raw "Después"

  // Interpolated metrics
  const getBootTime = () => {
    // 98 seconds to 11 seconds
    const val = 98 - (98 - 11) * (optimizerLevel / 100);
    return val.toFixed(0);
  };

  const getRamUsage = () => {
    // 87% to 18%
    const val = 87 - (87 - 18) * (optimizerLevel / 100);
    return val.toFixed(0);
  };

  const getSystemResponse = () => {
    // "Congelado/Lento" to "Velocidad Extrema"
    if (optimizerLevel < 30) return { label: 'Muy Lento / Colapsado', color: 'text-red-500 bg-red-50', pct: 15 };
    if (optimizerLevel < 70) return { label: 'Aceptable con Retraso', color: 'text-amber-500 bg-amber-50', pct: 55 };
    return { label: 'Windows Liviano Ultra Veloz', color: 'text-emerald-600 bg-emerald-50', pct: 98 };
  };

  const systemStatus = getSystemResponse();

  return (
    <div id="before-after-speed-demo" className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden max-w-4xl mx-auto my-8">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 relative">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Zap size={100} className="text-yellow-400" />
        </div>
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-blue-600 text-white text-xs font-bold uppercase px-2.5 py-1 rounded-full flex items-center gap-1">
            <Zap size={12} fill="currentColor" /> Exclusivo TechYuls
          </span>
          <span className="text-gray-400 text-xs">Simulador de Optimización</span>
        </div>
        <h3 className="text-2xl font-bold tracking-tight">Repotenciación de PC de Gama Baja</h3>
        <p className="text-gray-300 text-sm mt-1 max-w-xl">
          Instalamos y configuramos sistemas <span className="text-blue-400 font-semibold">Windows Livianos</span> personalizados de alta estabilidad. Hacemos que computadoras obsoletas o de bajos recursos funcionen como nuevas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
        {/* Interactive Comparison Visualizer */}
        <div className="md:col-span-7 bg-slate-950 p-6 flex flex-col justify-between min-h-[320px] relative text-white">
          
          {/* Simulation View Screen */}
          <div className="relative flex-1 flex flex-col items-center justify-center p-4">
            
            <div className="w-full max-w-sm bg-slate-900 ring-1 ring-slate-800 rounded-xl p-5 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Activity size={14} className="text-blue-500 animate-pulse" /> Administrador de Sistema
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 font-mono">
                  Intel Celeron / Core i3 / 4GB RAM
                </span>
              </div>

              {/* Dynamic OS representation based on slider value */}
              <div className="space-y-4">
                {/* Meter 1: CPU */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400 flex items-center gap-1">
                      <Cpu size={12} /> Carga del CPU
                    </span>
                    <span className={`font-mono font-semibold ${optimizerLevel < 40 ? 'text-red-400' : 'text-emerald-400'}`}>
                      {optimizerLevel < 40 ? '98%' : optimizerLevel < 70 ? '60%' : '14%'}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-300 ${optimizerLevel < 40 ? 'bg-red-500' : optimizerLevel < 70 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                      style={{ width: `${optimizerLevel < 40 ? '98%' : optimizerLevel < 70 ? '60%' : '14%'}` }}
                    />
                  </div>
                </div>

                {/* Meter 2: RAM */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">Memoria RAM Ocupada</span>
                    <span className={`font-mono font-semibold ${parseInt(getRamUsage()) > 60 ? 'text-red-400' : 'text-emerald-400'}`}>
                      {getRamUsage()}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-300 ${parseInt(getRamUsage()) > 60 ? 'bg-red-500 animate-pulse' : 'bg-emerald-400'}`}
                      style={{ width: `${getRamUsage()}%` }}
                    />
                  </div>
                </div>

                {/* Meter 3: Performance text description */}
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-gray-500">Estado general:</span>
                  <span className={`px-2 py-1 rounded text-[11px] font-medium ${systemStatus.color}`}>
                    {systemStatus.label}
                  </span>
                </div>
              </div>

              {/* System visual indicators */}
              <div className="mt-4 flex items-center justify-center gap-3 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                {optimizerLevel < 50 ? (
                  <div className="flex items-center gap-2 text-red-400 text-xs text-center animate-pulse">
                    <CircleAlert size={14} className="flex-shrink-0" />
                    <span>PC Congelándose. ¡Demora excesiva!</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-emerald-400 text-xs text-center">
                    <Zap size={14} className="text-yellow-400 animate-bounce" fill="currentColor" />
                    <span>¡Súper fluido! Respuesta instantánea.</span>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Slider input control */}
          <div className="p-4 bg-slate-900 border-t border-slate-800 rounded-b-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-red-400 font-semibold uppercase flex items-center gap-1">
                Lento (Antes)
              </span>
              <span className="text-xs text-blue-400 font-bold uppercase flex items-center gap-1">
                Arrastra para optimizar <ArrowRight size={12} className="animate-ping" />
              </span>
              <span className="text-xs text-emerald-400 font-semibold uppercase">
                TechYuls (Después)
              </span>
            </div>
            <input 
              id="optimize-range-slider"
              type="range" 
              min="0" 
              max="100" 
              value={optimizerLevel}
              onChange={(e) => setOptimizerLevel(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
            />
            <div className="text-center mt-3 text-[11px] text-gray-400">
              Usa el control deslizador para ver cómo cambia el rendimiento de Windows Liviano
            </div>
          </div>
        </div>

        {/* Marketing Metrics Panel */}
        <div className="md:col-span-5 bg-slate-50 p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-gray-100">
          <div>
            <h4 className="text-xs font-bold uppercase text-blue-700 tracking-wider mb-4 flex items-center gap-1.5">
              <Activity size={12} /> Resultados del Test de Rendimiento
            </h4>

            {/* Metric 1 */}
            <div className="bg-white rounded-xl p-4 border border-gray-200/60 shadow-sm mb-3 relative overflow-hidden">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <span className="text-xs text-gray-500 font-medium block">Tiempo de Arranque</span>
                  <div className="text-2xl font-bold font-mono text-slate-800 mt-1 flex items-baseline gap-1">
                    <span>{getBootTime()}</span>
                    <span className="text-xs font-normal text-gray-500">segundos</span>
                  </div>
                </div>
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <Timer size={18} />
                </div>
              </div>
              <p className="text-[11px] text-gray-400 mt-1">
                {optimizerLevel < 50 
                  ? 'La computadora demora más de un minuto y medio en encender y estar lista.'
                  : 'Listo para usar en escasos segundos con inicio ultrarrápido optimizado.'}
              </p>
            </div>

            {/* Metric 2 */}
            <div className="bg-white rounded-xl p-4 border border-gray-200/60 shadow-sm mb-4 relative overflow-hidden">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <span className="text-xs text-gray-500 font-medium block">Índice de Velocidad de Respuesta</span>
                  <div className="text-2xl font-bold font-mono text-slate-800 mt-1 flex items-baseline gap-1">
                    <span>{systemStatus.pct}%</span>
                    <span className="text-xs font-normal text-gray-500">Fluidez</span>
                  </div>
                </div>
                <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
                  <Cpu size={18} />
                </div>
              </div>
              <p className="text-[11px] text-gray-400 mt-1">
                {optimizerLevel < 50
                  ? 'Retraso de clics y programas congelados por procesos inútiles de Windows común.'
                  : 'Sistemas limpios y sin bloatware creados perfectamente para tareas de alta rotación.'}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <div className="bg-blue-50/80 border border-blue-100 rounded-xl p-4 text-xs text-blue-800 mb-2">
              <span className="font-bold flex items-center gap-1 mb-1 text-blue-900">
                💡 ¿Por qué es posible?
              </span>
              Configuramos versiones pulidas de Windows que consumen solo <strong>1.1 GB de RAM</strong> en reposo, en lugar de los 3.5 GB del Windows convencional. ¡Devuelve la vida a tu equipo guardando dinero!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
