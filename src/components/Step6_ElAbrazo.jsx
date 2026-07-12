import { motion } from 'framer-motion';
import { Heart, ArrowRight, ArrowLeft, ShieldAlert, HeartHandshake } from 'lucide-react';

export default function Step6_ElAbrazo({ onNext, onBack }) {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-bold uppercase tracking-wider mb-2">
        📖 Capítulo 5
      </span>
      <h2 className="serif-title text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4">
        Rompí Mis Leyes
      </h2>

      {/* Intimacy Icon */}
      <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-rose-200 to-amber-100 flex items-center justify-center text-2xl mb-4 shadow-sm">
        🤗
      </div>

      {/* Story details */}
      <div className="w-full space-y-3 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-xl border border-gray-100 bg-white/40 shadow-sm text-left"
        >
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
            Vengo de una familia donde casi no demostramos cariño por nadie; creció en un entorno donde el contacto físico ocurre acaso dos o tres veces máximo por año. Jamás me verás así con mi familia ni con otras personas...
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-4 rounded-xl border border-rose-200 bg-gradient-to-br from-rose-50 to-pink-50 shadow-sm text-left"
        >
          <p className="text-rose-800 text-sm sm:text-base leading-relaxed font-bold">
            Pero contigo pasa algo rarísimo: soy todo lo contrario. Contigo rompí todas mis leyes. Me muero por un abrazo tuyo, de esos que detienen el tiempo, y estaría mil horas abrazado a ti sin soltarte.
          </p>
        </motion.div>
      </div>

      {/* Central statement box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="w-full bg-white/80 border border-amber-200/50 rounded-2xl p-4 text-center relative shadow-sm mb-5"
      >
        <HeartHandshake size={20} className="text-rose-500 mx-auto mb-1 animate-bounce" />
        <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
          Esto es algo increíblemente especial para mí... porque tú activaste ese lado en mí. ❤️
        </p>
      </motion.div>

      {/* Buttons */}
      <div className="flex items-center gap-3 w-full">
        <button onClick={onBack} className="btn-back-premium">
          <ArrowLeft size={16} />
          Atrás
        </button>
        <button onClick={onNext} className="btn-premium flex-grow">
          El momento clave...
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
