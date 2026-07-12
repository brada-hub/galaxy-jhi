import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Step1_Intro from './components/Step1_Intro';
import Step2_ElClick from './components/Step2_ElClick';
import Step3_ElGris from './components/Step3_ElGris';
import Step4_MisReglasRotas from './components/Step4_MisReglasRotas';
import Step5_EnMisPensamientos from './components/Step5_EnMisPensamientos';
import Step6_ElAbrazo from './components/Step6_ElAbrazo';
import Step7_ElInstante from './components/Step7_ElInstante';
import Step8_Final from './components/Step8_Final';
import './index.css';

const TOTAL_STEPS = 8;

// Themes configuration mapping each step to its background, accent colors, and particle type
const THEMES = {
  1: {
    bg: 'radial-gradient(circle at top left, #fffaf4, #fffcf9 60%, #ffeef2)',
    accent: '#ff758f',
    particle: '✨',
    particleColor: 'text-amber-400/40',
    card: 'bg-white/95 border-white/60 text-gray-800 shadow-xl shadow-rose-100/40',
    variables: {
      '--theme-accent': '#ff758f',
      '--theme-accent-light': '#ff8fa3',
      '--theme-accent-dark': '#be185d',
      '--theme-accent-ultra': '#fff0f3',
      '--theme-accent-shadow': 'rgba(255, 117, 143, 0.3)',
      '--theme-accent-shadow-hover': 'rgba(255, 117, 143, 0.5)'
    }
  },
  2: {
    bg: 'radial-gradient(circle at center, #0b132b, #1c2541, #000814)',
    accent: '#38bdf8',
    particle: '★',
    particleColor: 'text-sky-300/40',
    card: 'bg-slate-900/80 border-sky-500/30 text-white shadow-2xl shadow-sky-500/10',
    variables: {
      '--theme-accent': '#38bdf8',
      '--theme-accent-light': '#7dd3fc',
      '--theme-accent-dark': '#0284c7',
      '--theme-accent-ultra': '#0c4a6e',
      '--theme-accent-shadow': 'rgba(56, 189, 248, 0.3)',
      '--theme-accent-shadow-hover': 'rgba(56, 189, 248, 0.5)'
    }
  },
  3: {
    bg: 'radial-gradient(circle, #f3f4f6, #e5e7eb, #d1d5db)', 
    accent: '#6b7280',
    particle: '⚫',
    particleColor: 'text-gray-400/20',
    card: 'bg-white/95 border-white/60 text-gray-800 shadow-xl',
    variables: {
      '--theme-accent': '#6b7280',
      '--theme-accent-light': '#9ca3af',
      '--theme-accent-dark': '#374151',
      '--theme-accent-ultra': '#f3f4f6',
      '--theme-accent-shadow': 'rgba(107, 114, 128, 0.2)',
      '--theme-accent-shadow-hover': 'rgba(107, 114, 128, 0.4)'
    }
  },
  4: {
    bg: 'radial-gradient(circle at bottom right, #fff7ed, #fffcf7 70%, #ffedd5)',
    accent: '#f97316',
    particle: '🏡',
    particleColor: 'text-orange-300/30',
    card: 'bg-white/95 border-white/60 text-gray-800 shadow-xl shadow-orange-100/30',
    variables: {
      '--theme-accent': '#ea580c',
      '--theme-accent-light': '#f97316',
      '--theme-accent-dark': '#c2410c',
      '--theme-accent-ultra': '#fff7ed',
      '--theme-accent-shadow': 'rgba(234, 88, 12, 0.3)',
      '--theme-accent-shadow-hover': 'rgba(234, 88, 12, 0.5)'
    }
  },
  5: {
    bg: 'radial-gradient(circle, #fef3c7, #fffbef 60%, #e0f2fe)', 
    accent: '#fbbf24',
    particle: '☁️',
    particleColor: 'text-sky-200/40',
    card: 'bg-white/95 border-white/60 text-gray-800 shadow-xl',
    variables: {
      '--theme-accent': '#d97706',
      '--theme-accent-light': '#f59e0b',
      '--theme-accent-dark': '#b45309',
      '--theme-accent-ultra': '#fffbeb',
      '--theme-accent-shadow': 'rgba(217, 119, 6, 0.3)',
      '--theme-accent-shadow-hover': 'rgba(217, 119, 6, 0.5)'
    }
  },
  6: {
    bg: 'radial-gradient(circle at top, #fff7ed, #fffaf5 50%, #fecaca)',
    accent: '#ef4444',
    particle: '🔥',
    particleColor: 'text-red-300/30',
    card: 'bg-white/95 border-white/60 text-gray-800 shadow-xl shadow-red-100/30',
    variables: {
      '--theme-accent': '#dc2626',
      '--theme-accent-light': '#ef4444',
      '--theme-accent-dark': '#b91c1c',
      '--theme-accent-ultra': '#fff5f5',
      '--theme-accent-shadow': 'rgba(220, 38, 38, 0.3)',
      '--theme-accent-shadow-hover': 'rgba(220, 38, 38, 0.5)'
    }
  },
  7: {
    bg: 'radial-gradient(circle at top left, #faf5ff, #fffcfc 60%, #ffe4e6)',
    accent: '#ec4899',
    particle: '❤️',
    particleColor: 'text-rose-300/40',
    card: 'bg-white/95 border-white/60 text-gray-800 shadow-xl shadow-rose-100/40',
    variables: {
      '--theme-accent': '#db2777',
      '--theme-accent-light': '#ec4899',
      '--theme-accent-dark': '#be185d',
      '--theme-accent-ultra': '#fdf2f8',
      '--theme-accent-shadow': 'rgba(219, 39, 119, 0.3)',
      '--theme-accent-shadow-hover': 'rgba(219, 39, 119, 0.5)'
    }
  },
  8: {
    bg: 'radial-gradient(circle at center, #ecfdf5, #fffcfd 60%, #fff1f2)',
    accent: '#10b981',
    particle: '🎉',
    particleColor: 'text-emerald-300/40',
    card: 'bg-white/95 border-white/60 text-gray-800 shadow-xl shadow-emerald-100/30',
    variables: {
      '--theme-accent': '#059669',
      '--theme-accent-light': '#10b981',
      '--theme-accent-dark': '#047857',
      '--theme-accent-ultra': '#ecfdf5',
      '--theme-accent-shadow': 'rgba(5, 150, 105, 0.3)',
      '--theme-accent-shadow-hover': 'rgba(5, 150, 105, 0.5)'
    }
  }
};

function FloatingBackground({ step }) {
  const currentTheme = THEMES[step] || THEMES[1];
  
  const particles = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => {
      const left = `${Math.random() * 100}%`;
      const delay = `${Math.random() * 8}s`;
      const duration = `${10 + Math.random() * 8}s`;
      const size = `${12 + Math.random() * 20}px`;
      return { id: i, left, delay, duration, size };
    });
  }, [step]); // Re-generate/fade when step changes to fit theme context

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 transition-all duration-1000">
      {particles.map((p) => (
        <span
          key={p.id}
          className={`floating-element ${currentTheme.particleColor}`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            fontSize: p.size,
          }}
        >
          {currentTheme.particle}
        </span>
      ))}
    </div>
  );
}


function ProgressBar({ currentStep }) {
  const percent = ((currentStep - 1) / (TOTAL_STEPS - 1)) * 100;
  const activeTheme = THEMES[currentStep] || THEMES[1];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 py-4 bg-white/70 backdrop-blur-md border-b border-gray-100/60 shadow-sm transition-all duration-1000">
      <div className="max-w-md mx-auto relative px-2">
        {/* Track */}
        <div className="h-1.5 w-full bg-gray-100 rounded-full relative overflow-hidden">
          <motion.div
            className="h-full"
            style={{ backgroundColor: activeTheme.accent }}
            initial={false}
            animate={{ width: `${percent}%` }}
            transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          />
        </div>

        {/* Sliding Heart Icon */}
        <motion.div
          className="absolute -top-2"
          style={{ left: `calc(${percent}% - 10px)` }}
          layout
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
        >
          <Heart 
            className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.15)] animate-bounce" 
            style={{ 
              color: activeTheme.accent, 
              fill: activeTheme.accent,
              transition: 'color 1s, fill 1s'
            }} 
            size={20} 
          />
        </motion.div>
      </div>
    </div>
  );
}

const pageVariants = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0, transition: { ease: "easeInOut", duration: 0.6 } },
  exit: { opacity: 0, x: -50, transition: { ease: "easeInOut", duration: 0.6 } },
};

export default function App() {
  const [step, setStep] = useState(1);
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      if (!isMuted) {
        audioRef.current.volume = 0.15; // Soft volume for background
        audioRef.current.play().catch((err) => {
          console.log("Audio autoplay blocked or failed:", err);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isMuted]);

  const next = useCallback(() => {
    setStep((s) => {
      if (s === 1) {
        setIsMuted(false); // Play music automatically on clicking entrance button
      }
      return Math.min(s + 1, TOTAL_STEPS);
    });
  }, []);

  const prev = useCallback(() => {
    setStep((s) => Math.max(s - 1, 1));
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prevVal) => !prevVal);
  }, []);

  // Reset scroll position on step change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const scrollables = document.querySelectorAll('.overflow-y-auto');
    scrollables.forEach((el) => {
      el.scrollTop = 0;
    });
  }, [step]);

  const renderStep = () => {
    switch (step) {
      case 1: return <Step1_Intro onNext={next} />;
      case 2: return <Step2_ElClick onNext={next} onBack={prev} />;
      case 3: return <Step3_ElGris onNext={next} onBack={prev} />;
      case 4: return <Step4_MisReglasRotas onNext={next} onBack={prev} />;
      case 5: return <Step5_EnMisPensamientos onNext={next} onBack={prev} />;
      case 6: return <Step6_ElAbrazo onNext={next} onBack={prev} />;
      case 7: return <Step7_ElInstante onNext={next} onBack={prev} />;
      case 8: return <Step8_Final onBack={prev} />;
      default: return null;
    }
  };

  const currentBackground = THEMES[step]?.bg || THEMES[1].bg;

  return (
    <div 
      className="min-h-dvh w-full relative overflow-x-hidden flex flex-col justify-center items-center transition-all duration-1000"
      style={{ background: currentBackground }}
    >
      <FloatingBackground step={step} />
      <ProgressBar currentStep={step} />

      {/* Discrete Floating Music Button */}
      <button
        onClick={toggleMute}
        className="fixed top-4 right-4 z-55 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 text-[10px] sm:text-xs font-semibold border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm text-gray-700 dark:text-white"
        style={{
          color: step === 2 ? '#ffffff' : 'inherit',
          borderColor: step === 2 ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)'
        }}
      >
        {isMuted ? (
          <>
            <span>🔇</span>
            <span>Música: Off</span>
          </>
        ) : (
          <>
            <span className="animate-pulse">🔊</span>
            <span>Música: On</span>
          </>
        )}
      </button>

      <audio 
        ref={audioRef}
        src="/Mujer Distante [2rUvABUaayE].mp3"
        loop
        preload="auto"
      />

      {/* Fully centered container */}
      <div className="pt-24 pb-12 px-3 sm:px-4 w-full z-10 flex-grow flex items-center justify-center">
        <div className="w-full max-w-[92vw] sm:max-w-md md:max-w-lg mx-auto flex flex-col justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className={`w-full p-6 sm:p-8 backdrop-blur-md rounded-3xl border flex flex-col justify-center items-center text-center relative overflow-hidden transition-all duration-1000 ${
                THEMES[step]?.card || 'bg-white/95 border-white/60 text-gray-800 shadow-xl'
              }`}
              style={{ 
                minHeight: '380px',
                ...THEMES[step]?.variables
              }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
