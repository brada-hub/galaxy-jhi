import { motion } from 'framer-motion';
import { Home, Compass, Heart, ArrowRight, ArrowLeft, Star, Coffee } from 'lucide-react';

export default function Step4_MisReglasRotas({ onNext, onBack }) {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-bold uppercase tracking-wider mb-2">
        📖 Capítulo 3
      </span>
      <h2 className="serif-title text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4">
        Mis Reglas Rotas 🔓
      </h2>

      {/* Stacked rules list */}
      <div className="w-full space-y-3 mb-5">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 text-left flex items-start gap-3"
        >
          <Home size={18} className="text-gray-400 mt-1 flex-shrink-0" />
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">Mi rutina</span>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
              Quiero que sepas algo: a mí no me gusta salir para nada, soy feliz metido en mi casa y evito el mundo exterior.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="p-4 rounded-xl border border-rose-200 bg-gradient-to-r from-rose-50 to-pink-50 text-left flex items-start gap-3 shadow-sm"
        >
          <Compass size={18} className="text-rose-500 mt-1 flex-shrink-0 animate-spin" style={{ animationDuration: '10s' }} />
          <div>
            <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest block mb-0.5">La gran excepción</span>
            <p className="text-rose-800 text-sm sm:text-base leading-relaxed font-bold">
              Pero contigo... contigo es la única razón por la que salgo. Nos vemos muy seguido, algo que jamás, pero jamás haría con ninguna otra persona.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="p-4 rounded-xl border border-white/60 bg-white/40 shadow-sm text-left flex items-start gap-3"
        >
          <Star size={18} className="text-amber-500 mt-1 flex-shrink-0 fill-amber-500" />
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">Lo que causas en mí</span>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed font-medium">
              Eres tú la que me pone nervioso, la que hace feliz mis días con el simple hecho de verla un segundo, la que me hace dejar cualquier pereza de lado con tal de compartir un momento juntos.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-3 w-full mt-2">
        <button onClick={onBack} className="btn-back-premium">
          <ArrowLeft size={16} />
          Atrás
        </button>
        <button onClick={onNext} className="btn-premium flex-grow">
          ¿En qué pienso?
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
