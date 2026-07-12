import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Mail, MailOpen, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';
import jhi2 from '../assets/jhi2.jpeg';

function heartConfetti() {
  const defaults = { startVelocity: 30, spread: 360, ticks: 100, zIndex: 9999 };
  const colors = ['#ff758f', '#ff8fa3', '#ffb3c1', '#ffccd5', '#ff4d6d', '#ff0a54'];

  confetti({ ...defaults, particleCount: 100, origin: { x: 0.5, y: 0.4 }, colors });
  
  setTimeout(() => {
    confetti({ ...defaults, particleCount: 50, origin: { x: 0.2, y: 0.5 }, colors });
    confetti({ ...defaults, particleCount: 50, origin: { x: 0.8, y: 0.5 }, colors });
  }, 250);

  setTimeout(() => {
    confetti({ ...defaults, particleCount: 80, origin: { x: 0.5, y: 0.8 }, colors, startVelocity: 45 });
  }, 450);
}

export default function Step8_Final({ onBack }) {
  const [isOpen, setIsOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [rejectPos, setRejectPos] = useState({ x: 0, y: 0 });

  const handleOpenLetter = () => {
    setIsOpen(true);
  };

  const handleAccept = () => {
    setAccepted(true);
    heartConfetti();
    const interval = setInterval(heartConfetti, 800);
    setTimeout(() => clearInterval(interval), 4000);
  };

  const handleRejectHover = useCallback(() => {
    // Generate random coordinate displacement within a safe card container bound
    const randomX = (Math.random() - 0.5) * 180; // range from -90px to 90px
    const randomY = (Math.random() - 0.5) * 80;  // range from -40px to 40px
    setRejectPos({ x: randomX, y: randomY });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full relative min-h-[350px]">
      <AnimatePresence mode="wait">
        {/* PHASE 1: THE WAX SEALED ENVELOPE */}
        {!isOpen && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -30, rotate: -5 }}
            transition={{ type: 'spring', damping: 15 }}
            className="flex flex-col items-center justify-center py-6 text-center"
          >
            {/* Sealed Envelope Graphic */}
            <div className="relative mb-6 flex items-center justify-center">
              <motion.div
                animate={{ 
                  y: [0, -6, 0],
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 3, 
                  ease: "easeInOut" 
                }}
                className="w-48 h-32 bg-stone-100 rounded-2xl shadow-lg border border-stone-200/60 relative overflow-hidden flex flex-col items-center justify-center"
              >
                {/* Envelope Flap Back */}
                <div className="absolute inset-0 bg-stone-50/50" />
                <div className="absolute top-0 inset-x-0 h-16 bg-stone-200/40 rounded-b-[100px] border-b border-stone-300/30" />
                
                {/* Mail Icon Behind */}
                <Mail size={44} className="text-rose-200/80 mb-2" />
                
                {/* For Jhi handwritten look */}
                <span className="serif-title text-sm italic text-stone-500 tracking-wider">
                  Para: Jhi ✨
                </span>
              </motion.div>

              {/* Wax Seal - Pulsing Red Heart Button */}
              <motion.button
                onClick={handleOpenLetter}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className="absolute w-14 h-14 bg-rose-600 hover:bg-rose-500 rounded-full border-4 border-rose-200 shadow-lg shadow-rose-500/30 flex items-center justify-center cursor-pointer z-10"
                title="Abrir carta"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <Heart size={20} className="text-white fill-white" />
                </motion.div>
              </motion.button>
            </div>

            <h3 className="serif-title text-xl font-bold text-gray-800 mb-2">
              Tienes una carta pendiente
            </h3>
            <p className="text-gray-500 text-xs max-w-[260px] leading-relaxed">
              Brayan ha escrito unas palabras de cierre para ti. Haz clic en el sello de corazón para abrirla.
            </p>
          </motion.div>
        )}

        {/* PHASE 2: THE OPEN LETTER & THE QUESTION */}
        {isOpen && !accepted && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ type: 'spring', damping: 18 }}
            className="w-full flex flex-col items-center"
          >
            {/* The Letter Paper */}
            <div className="w-full max-w-md bg-stone-50/50 border border-stone-200/40 rounded-2xl p-5 mb-5 relative shadow-inner text-left">
              {/* Paper line indicator */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 border-l border-dashed border-red-200/50" />
              
              <div className="pl-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="serif-title text-sm italic text-rose-500 font-bold">
                    Entonces, Jhi...
                  </span>
                  <Sparkles size={14} className="text-amber-400 animate-pulse" />
                </div>
                
                <p className="serif-title text-gray-700 text-xs sm:text-sm leading-relaxed font-semibold italic">
                  "Sé que a veces me dices que me falta vivir muchísimo más, que tal vez a tu lado parezco un niño descubriendo el mundo... Y es verdad que me falta mucho por aprender y recorrer, pero precisamente por eso quiero vivir todo lo que venga junto a ti. La madurez no es haberlo hecho todo, es saber exactamente lo que uno quiere, y yo te quiero a ti."
                </p>
                
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">
                  Por eso, por encima de todo, quiero que tengas la seguridad de algo: mis intenciones contigo son las más sinceras, limpias y puras que vas a encontrar en este mundo. No te quiero para un ratito, no quiero que esto sea algo pasajero. De verdad me enamoré de ti, de tu forma de ser, de todo lo que eres. Quiero estar ahí para ti, cuidarte, apoyarte y caminar a tu lado en serio... porque lo que siento por ti es real. ❤️
                </p>
                
                <div className="w-full h-px bg-stone-200/60 my-2" />
                
                <p className="text-xs text-stone-400 text-right italic font-semibold">
                  Con cariño, Brayan 💚
                </p>
              </div>
            </div>

            {/* Accept Button with Gorgeous Emerald Pulse */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full max-w-xs mb-3 z-10"
            >
              <button
                onClick={handleAccept}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white rounded-2xl font-bold text-base shadow-md shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 border border-emerald-400/20"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                <Heart size={18} className="fill-white animate-pulse" />
                Aceptar este detalle virtual ❤️
              </button>
            </motion.div>

            {/* Dodge Reject Button Container */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="w-full max-w-xs h-14 flex items-center justify-center relative overflow-visible"
            >
              <motion.button
                animate={{ x: rejectPos.x, y: rejectPos.y }}
                transition={{ type: "spring", stiffness: 180, damping: 12 }}
                onMouseEnter={handleRejectHover}
                onTouchStart={handleRejectHover}
                className="absolute py-2 px-5 bg-white text-gray-400 rounded-xl text-xs font-semibold border border-gray-200 shadow-sm cursor-pointer hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200 transition-colors"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Cerrar pestaña 😢
              </motion.button>
            </motion.div>

            {/* Re-read button */}
            <motion.button
              onClick={onBack}
              className="btn-back-premium mt-3 z-10"
            >
              <ArrowLeft size={16} />
              Releer la historia
            </motion.button>
          </motion.div>
        )}

        {/* PHASE 3: THE COMPLETED / ACCEPTED STATE */}
        {isOpen && accepted && (
          <motion.div
            key="accepted"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', damping: 14 }}
            className="flex flex-col items-center justify-center text-center w-full"
          >
            {/* Blooming Heart Animation */}
            <div className="relative mb-6">
              <motion.div
                animate={{ 
                  scale: [1, 1.25, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="text-6xl filter drop-shadow-md"
              >
                💝
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 bg-pink-400/30 rounded-full blur-xl -z-10"
              />
            </div>

            <h2 className="serif-title text-3xl font-extrabold text-gray-800 mb-4">
              ¡Gracias, Jhi!
            </h2>

            {/* Polaroid frame of both */}
            <div className="flex justify-center mb-5">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 0 }}
                className="w-36 p-2 bg-white rounded-md shadow-md border border-gray-100 rotate-[3deg] transition-all flex flex-col items-center"
              >
                <div className="w-full aspect-square bg-gray-100 rounded overflow-hidden relative flex items-center justify-center border border-gray-200/50">
                  <img 
                    src={jhi2} 
                    alt="Tú, la más bonita" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-[10px] text-gray-400 bg-pink-50/80 p-2 text-center font-medium hidden">
                    <Heart size={16} className="text-pink-400 animate-pulse mb-1 fill-pink-100" />
                    <span>Tú... la más bonita 💕</span>
                    <span className="text-[8px] text-gray-300 mt-0.5">(jhi2.jpeg)</span>
                  </div>
                </div>
                <span className="serif-title text-[10px] text-gray-500 mt-2 font-bold italic tracking-wide">
                  Tú... la más bonita 💕
                </span>
              </motion.div>
            </div>

            {/* Elegant Quote Cards */}
            <div className="w-full max-w-sm space-y-3 mb-6">
              {/* Main quote card */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100/50 rounded-2xl p-5 shadow-sm relative overflow-hidden"
              >
                <div className="absolute top-1 right-2 text-rose-200/50 text-6xl serif-title pointer-events-none select-none">“</div>
                <p className="serif-title text-rose-600 italic text-sm leading-relaxed font-bold">
                  "Gracias por hacerme sentir amado en un mundo donde me he sentido tan solito."
                </p>
              </motion.div>

              {/* Second promise card */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white/90 border border-stone-200/40 rounded-xl p-4 shadow-sm"
              >
                <p className="text-gray-600 text-xs font-semibold leading-relaxed">
                  "No sé qué hice bien para merecerte en mi vida, pero prometo cuidarte todos los días."
                </p>
              </motion.div>

              {/* Third gratitude card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="bg-rose-100/30 border border-rose-200/40 rounded-xl p-4 shadow-sm"
              >
                <p className="text-rose-700 text-xs font-bold leading-relaxed italic">
                  "...y, sobre todo, gracias por existir."
                </p>
              </motion.div>
            </div>

            {/* Cute Signature */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-xs font-bold text-rose-400 tracking-wider flex items-center gap-1"
            >
              Con muchísimo amor — Brayan <span className="text-emerald-500">💚</span>
            </motion.p>

            {/* Back Button */}
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              onClick={onBack} 
              className="btn-back-premium mt-6"
            >
              <ArrowLeft size={14} />
              Volver a leer
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
