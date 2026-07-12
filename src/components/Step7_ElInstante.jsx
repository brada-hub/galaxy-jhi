import { motion } from 'framer-motion';
import { Heart, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';

export default function Step7_ElInstante({ onNext, onBack }) {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* Date display for the first kiss */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', delay: 0.1 }}
        className="flex flex-col items-center justify-center p-2.5 bg-rose-50 border border-rose-200 rounded-3xl mb-4 shadow-[0_4px_15px_rgba(244,63,94,0.1)] px-5 text-center animate-fade-in"
      >
        <h3 className="serif-title text-2xl font-black text-rose-600">
          27 de Junio
        </h3>
        <p className="text-[10px] text-rose-500 font-bold uppercase tracking-widest mt-0.5">
          Un sábado inolvidable 💋
        </p>
      </motion.div>

      <h2 className="serif-title text-xl sm:text-2xl font-extrabold text-gray-800 mb-4">
        Capítulo 6: El Piquito Robado
      </h2>

      {/* Floating Heart Graphic */}
      <div className="relative mb-4">
        <motion.div
          animate={{ 
            y: [0, -8, 0],
            rotate: [0, 6, -6, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-100 to-pink-200 flex items-center justify-center text-3xl shadow-sm border border-white text-rose-500 fill-rose-500 animate-float"
        >
          ❤️
        </motion.div>
        <motion.div
          animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -top-1.5 -right-1.5 text-amber-400"
        >
          ✨
        </motion.div>
      </div>

      {/* Narrative segments */}
      <div className="w-full space-y-3 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-xl border border-gray-100 bg-white/40 shadow-sm text-left"
        >
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            Sé que a veces no pienso del todo bien, y peor aún cuando siento que algo está pasando... Me pongo muy sentimental contigo, y de verdad te pido perdón si en algún momento te hice sentir incómoda; lo que menos quiero en esta vida es dañarte.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-4 rounded-xl border border-rose-200 bg-gradient-to-r from-rose-50 to-pink-50 shadow-sm text-left"
        >
          <p className="text-rose-800 text-sm sm:text-base leading-relaxed font-bold">
            Como el otro día, que me dejé llevar por el momento y te robé ese piquito al despedirnos... te juro que me dejó con el corazón flotando en el aire. Cuando estoy contigo las emociones simplemente me desbordan.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="p-4 rounded-xl border border-gray-100 bg-white/40 shadow-sm text-left"
        >
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
            Solo quiero prometerte que voy a protegerte, cuidarte y quererte con todo lo que soy... hasta donde tú me lo permitas.
          </p>
        </motion.div>
      </div>

      {/* Bottom sticker */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1 }}
        className="w-full bg-white/80 border border-rose-100 rounded-2xl p-4 text-center relative shadow-sm mb-5"
      >
        <p className="serif-title text-gray-800 text-sm sm:text-base font-bold mb-0.5">
          Porque para mí eres perfecta tal y como eres...
        </p>
        <p className="text-rose-500 text-xs sm:text-sm leading-relaxed font-extrabold">
          y te quiero demasiado ❤️
        </p>
      </motion.div>

      {/* Buttons */}
      <div className="flex items-center gap-3 w-full">
        <button onClick={onBack} className="btn-back-premium">
          <ArrowLeft size={16} />
          Atrás
        </button>
        <button onClick={onNext} className="btn-premium flex-grow">
          El paso final...
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
