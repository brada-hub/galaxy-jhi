import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, ArrowRight, ArrowLeft, Heart } from 'lucide-react';
import jhi1 from '../assets/jhi1.jpeg';

export default function Step5_EnMisPensamientos({ onNext, onBack }) {
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsNight((n) => !n);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className="flex flex-col items-center justify-center w-full relative"
      style={{
        '--theme-accent': isNight ? '#818cf8' : '#d97706',
        '--theme-accent-light': isNight ? '#a5b4fc' : '#f59e0b',
        '--theme-accent-dark': isNight ? '#4f46e5' : '#b45309',
        '--theme-accent-ultra': isNight ? '#1e1b4b' : '#fffbeb',
        '--theme-accent-shadow': isNight ? 'rgba(129, 140, 248, 0.3)' : 'rgba(217, 119, 6, 0.3)',
        '--theme-accent-shadow-hover': isNight ? 'rgba(129, 140, 248, 0.5)' : 'rgba(217, 119, 6, 0.5)',
      }}
    >
      {/* Full-screen Background override */}
      <div 
        className="fixed inset-0 z-[-2] transition-all duration-[2000ms] ease-out pointer-events-none"
        style={{
          background: isNight
            ? 'linear-gradient(to bottom, #090d16, #111827 70%, #1e1b4b)'
            : 'linear-gradient(to bottom, #fef3c7, #fffbf2 60%, #bae6fd)',
        }}
      />

      {/* Card Internal Background Overlay */}
      <div 
        className="absolute inset-0 z-[-1] transition-all duration-[2000ms] ease-out pointer-events-none"
        style={{
          background: isNight
            ? 'linear-gradient(to bottom, #111827, #1e293b)'
            : 'linear-gradient(to bottom, #fffefc, #ffffff)',
        }}
      />

      {/* Title / Indicator */}
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 border transition-all duration-1000 ${
        isNight 
          ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300' 
          : 'bg-amber-50 border-amber-200 text-amber-600'
      }`}>
        📖 Capítulo 4
      </span>

      <h2 className={`serif-title text-2xl sm:text-3xl font-extrabold mb-4 transition-colors duration-1000 ${
        isNight ? 'text-white' : 'text-gray-800'
      }`}>
        Día y Noche 🌓
      </h2>

      {/* Sun/Moon Orb */}
      <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 relative overflow-hidden shadow-inner bg-white/10 border border-white/20 z-10">
        <AnimatePresence mode="wait">
          {!isNight ? (
            <motion.div
              key="sun"
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -25, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-amber-500"
            >
              <Sun size={32} className="animate-spin" style={{ animationDuration: '25s' }} />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -25, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-sky-200"
            >
              <Moon size={28} className="animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Story text (stacked layout, no columns) */}
      <div className="w-full space-y-3 mb-4 z-10">
        <p className={`text-sm sm:text-base leading-relaxed font-medium transition-colors duration-1000 text-center px-2 ${
          isNight ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Te has metido tan adentro de mí que ya no tengo control de mis pensamientos.
        </p>

        {/* Day thought stacked */}
        <div className={`p-4 rounded-xl border transition-all duration-1000 text-left ${
          isNight 
            ? 'bg-white/5 border-white/10' 
            : 'bg-amber-50/40 border-amber-100/60 shadow-sm'
        }`}>
          <h4 className={`text-[10px] font-extrabold uppercase tracking-widest mb-0.5 transition-colors duration-1000 ${
            isNight ? 'text-amber-400' : 'text-amber-600'
          }`}>De Día</h4>
          <p className={`text-xs sm:text-sm leading-relaxed font-medium transition-colors duration-1000 ${
            isNight ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Estás presente en cada cosa que hago, en cada idea, a cada hora.
          </p>
        </div>

        {/* Night thought stacked */}
        <div className={`p-4 rounded-xl border transition-all duration-1000 text-left ${
          isNight 
            ? 'bg-indigo-500/10 border-indigo-400/20' 
            : 'bg-white/40 border-white/60'
        }`}>
          <h4 className={`text-[10px] font-extrabold uppercase tracking-widest mb-0.5 transition-colors duration-1000 ${
            isNight ? 'text-sky-300 font-bold' : 'text-gray-400'
          }`}>De Noche</h4>
          <p className={`text-xs sm:text-sm leading-relaxed font-medium transition-colors duration-1000 ${
            isNight ? 'text-gray-200' : 'text-gray-500'
          }`}>
            Cuando por fin cierro los ojos, te sueño.
          </p>
        </div>

        <p className={`text-sm sm:text-base leading-relaxed font-bold transition-colors duration-1000 text-center ${
          isNight ? 'text-rose-300' : 'text-rose-500'
        }`}>
          Estás en mi mente las 24 horas del día y no hay nada más bonito que eso.
        </p>

        {/* Polaroid frame of Jhi */}
        <div className="flex justify-center py-2">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 0 }}
            className="w-36 p-2 bg-white rounded-md shadow-md border border-gray-100 rotate-[-2deg] transition-all flex flex-col items-center"
          >
            <div className="w-full aspect-square bg-gray-100 rounded overflow-hidden relative flex items-center justify-center border border-gray-200/50">
              <img 
                src={jhi1} 
                alt="Pensándote" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-[10px] text-gray-400 bg-pink-50/80 p-2 text-center font-medium hidden">
                <Heart size={16} className="text-pink-400 animate-pulse mb-1 fill-pink-100" />
                <span>Foto de ella 🌸</span>
                <span className="text-[8px] text-gray-300 mt-0.5">(jhi1.jpeg)</span>
              </div>
            </div>
            <span className="serif-title text-[10px] text-gray-500 mt-2 font-bold italic tracking-wide">
              Siempre tú... ☁️
            </span>
          </motion.div>
        </div>
      </div>

      {/* Manual toggle */}
      <button 
        onClick={() => setIsNight(!isNight)}
        className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-all duration-500 shadow-sm mb-5 z-10 ${
          isNight 
            ? 'bg-white/10 border-white/20 text-sky-200 hover:bg-white/20' 
            : 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
        }`}
      >
        {isNight ? 'Cambiar a Día ☀️' : 'Cambiar a Noche 🌙'}
      </button>

      {/* Buttons */}
      <div className="flex items-center gap-3 w-full z-10">
        <button 
          onClick={onBack} 
          className="btn-back-premium transition-all duration-1000"
        >
          <ArrowLeft size={16} />
          Atrás
        </button>
        <button 
          onClick={onNext} 
          className="btn-premium flex-grow transition-all duration-1000"
        >
          Ver mi gran cambio...
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
