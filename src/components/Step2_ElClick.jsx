import { motion } from 'framer-motion';
import { Calendar, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';

export default function Step2_ElClick({ onNext, onBack }) {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* Date Display */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', delay: 0.2 }}
        className="flex flex-col items-center justify-center p-3 bg-sky-950/60 border border-sky-500/40 rounded-3xl mb-4 shadow-[0_4px_20px_rgba(56,189,248,0.15)] px-6 text-center"
      >
        <h3 className="serif-title text-3xl font-black text-sky-300">
          11 de Junio
        </h3>
        <p className="text-[10px] text-sky-200 font-bold uppercase tracking-widest mt-0.5">
          Un jueves que lo cambió todo
        </p>
      </motion.div>

      {/* Story Text */}
      <div className="w-full space-y-4 mb-5 max-h-[48vh] overflow-y-auto px-1">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-5 rounded-2xl border border-sky-500/20 bg-slate-950/45 text-left space-y-4 shadow-inner"
        >
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
            Hay fechas comunes que marcan un antes y un después en la vida, y para mí esa fecha lleva tu nombre. Ese día te vi y, te lo juro, experimenté ese 'click' del que tanto hablan, pero de una forma que me desarmó por completo.
          </p>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
            Fue un instante rarísimo: te vi pasar de lejos y mi mente se desconectó del mundo entero; todo el ruido de alrededor se apagó y mi mirada solo pudo seguirte a ti, pensando en lo hermosa que eras.
          </p>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
            Pero el verdadero impacto vino después, cuando te acercaste a firmar. Al tenerte cerca, al escuchar cómo hablabas y ver tus gestos, me di cuenta de que ese 'click' era real y que ya no había vuelta atrás.
          </p>
          <p className="text-sky-300 text-sm sm:text-base leading-relaxed font-bold">
            Fuiste lo más bonito de mi día y, te lo juro, desde esa misma noche me la pasé pensándote con una sensación en el pecho que jamás en mi vida había sentido. Supe, sin ninguna duda, que algo hermoso, y completamente fuera de mis planes, estaba comenzando.
          </p>
        </motion.div>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-3 w-full mt-2">
        <button onClick={onBack} className="btn-back-premium">
          <ArrowLeft size={16} />
          Atrás
        </button>
        <button onClick={onNext} className="btn-premium flex-grow">
          ¿Y luego qué?
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
