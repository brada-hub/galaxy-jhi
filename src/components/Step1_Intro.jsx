import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowRight, Sparkles } from 'lucide-react';
import Typed from 'typed.js';

export default function Step1_Intro({ onNext }) {
  const typedRef = useRef(null);
  const typedInstance = useRef(null);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    typedInstance.current = new Typed(typedRef.current, {
      strings: [
        'A veces las palabras se me quedan atrapadas en la garganta y me cuesta expresarme en persona...^400 los nervios me ganan cuando te tengo al frente.^500\nSé que incluso haciéndolo por escrito tal vez no logre expresarme del todo bien,^300 pero llegaste tú,^300 rompiste todas mis estructuras y me sacaste de mi burbuja.^500\nPor eso programé esta página: porque es mi única forma de intentar decirte,^300 sin que se me haga un nudo en la garganta,^300 todo lo que siento...'
      ],
      typeSpeed: 30,
      backSpeed: 20,
      loop: false,
      showCursor: true,
      cursorChar: '🌸',
      onComplete: () => {
        setIsComplete(true);
      }
    });

    return () => {
      if (typedInstance.current) typedInstance.current.destroy();
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <motion.div
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 10 }}
        className="mb-4 relative"
      >
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-100 to-pink-200 flex items-center justify-center shadow-md">
          <Heart size={32} className="text-rose-500 fill-rose-500 pulse-heart" />
        </div>
        <motion.div
          animate={{ scale: [1, 1.25, 1], rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -top-1 -right-1"
        >
          <Sparkles size={18} className="text-amber-400" />
        </motion.div>
      </motion.div>

      <h1 className="serif-title text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600 mb-1 leading-tight">
        Las palabras que me faltan
      </h1>

      <p className="text-[10px] tracking-widest text-pink-400 font-bold uppercase mb-4">
        Para ti, con toda mi sinceridad
      </p>

      {/* Typed message container */}
      <div className="w-full min-h-[170px] sm:min-h-[140px] flex items-center justify-start bg-white/40 border border-white/60 rounded-2xl p-5 shadow-inner mb-6 text-left">
        <p className="text-gray-700 font-medium text-sm sm:text-base leading-relaxed font-sans italic whitespace-pre-line">
          <span ref={typedRef} />
        </p>
      </div>

      {/* Button */}
      <motion.div
        whileHover={isComplete ? { scale: 1.05 } : {}}
        whileTap={isComplete ? { scale: 0.95 } : {}}
      >
        <button 
          onClick={onNext} 
          disabled={!isComplete}
          className={`btn-premium transition-all duration-500 ${
            !isComplete 
              ? 'opacity-40 cursor-not-allowed scale-95 shadow-none pointer-events-none' 
              : ''
          }`}
        >
          Entrar a nuestro tiempo
          <ArrowRight size={18} />
        </button>
      </motion.div>

      <AnimatePresence mode="wait">
        {isComplete ? (
          <motion.p
            key="hint-complete"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 text-[10px] text-rose-400 font-semibold tracking-wider"
          >
            Presiona el botón para continuar 💕
          </motion.p>
        ) : (
          <motion.p
            key="hint-typing"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.7, 0.3], transition: { repeat: Infinity, duration: 1.5 } }}
            className="mt-4 text-[10px] text-gray-400/80 font-medium tracking-wider"
          >
            Espera a que termine de escribirse... ✍️
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
