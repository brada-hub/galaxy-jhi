import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, Sparkles, Palette } from 'lucide-react';

export default function Step3_ElGris({ onNext, onBack }) {
  const [isColored, setIsColored] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsColored(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div 
      className="flex flex-col items-center justify-center w-full relative"
      style={{
        '--theme-accent': isColored ? '#ec4899' : '#6b7280',
        '--theme-accent-light': isColored ? '#f472b6' : '#9ca3af',
        '--theme-accent-dark': isColored ? '#db2777' : '#374151',
        '--theme-accent-ultra': isColored ? '#fdf2f8' : '#f3f4f6',
        '--theme-accent-shadow': isColored ? 'rgba(236, 72, 153, 0.3)' : 'rgba(107, 114, 128, 0.2)',
        '--theme-accent-shadow-hover': isColored ? 'rgba(236, 72, 153, 0.5)' : 'rgba(107, 114, 128, 0.4)',
      }}
    >
      {/* Full-screen Page Background override */}
      <div 
        className="fixed inset-0 z-[-2] transition-all duration-[2500ms] ease-out pointer-events-none"
        style={{
          background: isColored
            ? 'radial-gradient(circle at center, #ffebee, #fff5f6 50%, #f3e5f5)'
            : 'radial-gradient(circle at center, #f3f4f6, #e5e7eb 70%, #d1d5db)',
        }}
      />

      {/* Card Internal Background Overlay */}
      <div 
        className="absolute inset-0 z-[-1] transition-all duration-[2000ms] ease-out pointer-events-none"
        style={{
          background: isColored
            ? 'radial-gradient(circle at center, #fff9fa, #ffffff)'
            : 'radial-gradient(circle at center, #f9fafb, #f3f4f6)',
        }}
      />

      {/* Heading / Indicator */}
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 border transition-all duration-1000 ${
        isColored 
          ? 'bg-pink-50 border-pink-100 text-pink-600' 
          : 'bg-gray-100 border-gray-200 text-gray-500'
      }`}>
        <Palette size={12} className={isColored ? 'animate-bounce' : ''} /> Capítulo 2
      </span>

      <h2 className="serif-title text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4 transition-colors duration-1000">
        Un Mundo sin Buscar Nada
      </h2>

      {/* Story Text */}
      <div className="w-full space-y-3 mb-5">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`p-4 rounded-xl border transition-all duration-[2000ms] ${
            isColored 
              ? 'bg-white/90 border-pink-100 text-gray-700' 
              : 'bg-gray-50/50 border-gray-300 text-gray-400'
          }`}
        >
          <p className="text-sm sm:text-base leading-relaxed font-medium text-left">
            Antes de ti, yo no buscaba nada. Me rehusaba por completo a conocer a alguien, estaba cómodo en mi soledad y mi mundo era de un tono gris, plano, sin muchas sorpresas.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className={`p-4 rounded-xl border transition-all duration-[2000ms] shadow-sm ${
            isColored 
              ? 'bg-gradient-to-tr from-pink-100/40 to-purple-100/35 border-pink-200 text-pink-800' 
              : 'bg-gray-100/60 border-gray-400 text-gray-500 font-bold'
          }`}
        >
          <p className="text-sm sm:text-base leading-relaxed font-bold text-left">
            Pero apareciste tú... y sin pedir permiso, le pusiste los colores más hermosos a mi vida.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className={`p-4 rounded-xl border transition-all duration-[2000ms] ${
            isColored 
              ? 'bg-white/90 border-pink-100 text-gray-700' 
              : 'bg-gray-50/50 border-gray-300 text-gray-400'
          }`}
        >
          <p className="text-sm sm:text-base leading-relaxed font-medium text-left">
            Reviviste cosas en mí que creía apagadas y, de repente, contigo simplemente quise todo.
          </p>
        </motion.div>
      </div>

      {/* Dynamic trigger button */}
      <button 
        onClick={() => setIsColored(!isColored)}
        className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-all duration-500 shadow-sm mb-6 z-10 ${
          isColored
            ? 'bg-pink-50 border-pink-200 text-pink-600 hover:bg-pink-100'
            : 'bg-gray-100 border-gray-300 text-gray-600 hover:bg-gray-200'
        }`}
      >
        {isColored ? 'Volver al tono gris 🌑' : 'Pintar mi mundo de colores 🌸'}
      </button>

      {/* Buttons */}
      <div className="flex items-center gap-3 w-full z-10">
        <button 
          onClick={onBack} 
          className="btn-back-premium transition-colors duration-1000"
        >
          <ArrowLeft size={16} />
          Atrás
        </button>
        <button 
          onClick={onNext} 
          className="btn-premium flex-grow transition-all duration-1000"
        >
          Ver mis reglas rotas...
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
