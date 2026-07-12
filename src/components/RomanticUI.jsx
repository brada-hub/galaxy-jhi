import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Mensajes que se revelan al abrir cada puerta
const DOOR_MESSAGES = [
  {
    color: '#4169E1',
    title: '💙 Puerta de Sully',
    message: 'Hay personas que llegan a tu vida y la cambian por completo. Tu fuiste una de esas personas para mi.',
  },
  {
    color: '#85E042',
    title: '💚 Puerta de Mike',
    message: 'Me gusta decir que soy feliz con poco, pero soy feliz contigo y tu eres bastante.',
  },
  {
    color: '#9d4edd',
    title: '💜 Puerta Secreta',
    message: 'Si me preguntaran cual es mi lugar favorito, diria que es a tu lado. Siempre a tu lado.',
  },
  {
    color: '#ff6b9d',
    title: '💖 Puerta del Amor',
    message: 'Tu sonrisa tiene el superpoder de arreglar cualquier mal dia que yo pueda tener.',
  },
  {
    color: '#ffd93d',
    title: '⭐ Puerta de los Sueños',
    message: 'Eres y seguiras siendo lo que en mis sueños le pedia a la vida. Mi persona favorita.',
  },
  {
    color: '#00c9a7',
    title: '🌊 Puerta Infinita',
    message: 'No me cansaria de mirarte ni aunque pasara toda una vida entera haciendolo.',
  },
];

// Componente de una puerta individual
function DoorCard({ door, index, isOpen, onOpen, totalOpened }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateY: -30 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ delay: index * 0.15, type: 'spring', damping: 15 }}
      style={{
        perspective: '1000px',
        width: '100%',
        maxWidth: '280px',
      }}
    >
      <motion.div
        onClick={() => !isOpen && onOpen(index)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        animate={{
          rotateY: isOpen ? 180 : 0,
          scale: isHovered && !isOpen ? 1.05 : 1,
        }}
        transition={{ duration: 0.6, type: 'spring', damping: 20 }}
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '3/4',
          cursor: isOpen ? 'default' : 'pointer',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* FRENTE de la puerta (cerrada) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            borderRadius: '16px',
            background: `linear-gradient(145deg, ${door.color}, ${door.color}99)`,
            boxShadow: isHovered && !isOpen
              ? `0 20px 40px ${door.color}60, 0 0 60px ${door.color}30`
              : `0 8px 24px rgba(0,0,0,0.4)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            transition: 'box-shadow 0.3s',
            overflow: 'hidden',
          }}
        >
          {/* Decoración de puerta */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            border: `3px solid rgba(255,255,255,0.2)`,
            borderRadius: '16px',
            margin: '8px',
            pointerEvents: 'none',
          }} />
          
          {/* Perilla */}
          <div style={{
            position: 'absolute', right: '20px', top: '50%',
            width: '16px', height: '16px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #ffd700, #ffaa00)',
            boxShadow: '0 2px 8px rgba(255,215,0,0.5)',
          }} />

          {/* Número de puerta */}
          <div style={{
            fontSize: 'clamp(3rem, 10vw, 5rem)',
            fontWeight: '900',
            color: 'rgba(255,255,255,0.25)',
            fontFamily: 'system-ui, sans-serif',
            lineHeight: 1,
          }}>
            {index + 1}
          </div>

          <div style={{
            fontSize: 'clamp(0.7rem, 2.5vw, 0.9rem)',
            color: 'rgba(255,255,255,0.8)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            fontFamily: 'system-ui, sans-serif',
            marginTop: '0.5rem',
          }}>
            Toca para abrir
          </div>
        </div>

        {/* REVERSO de la puerta (mensaje) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderRadius: '16px',
            background: `linear-gradient(145deg, #0a0a1a, #1a1a3a)`,
            border: `2px solid ${door.color}`,
            boxShadow: `0 10px 30px rgba(0,0,0,0.5), inset 0 0 30px ${door.color}20`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(1rem, 3vw, 1.5rem)',
            textAlign: 'center',
          }}
        >
          <div style={{
            fontSize: 'clamp(0.75rem, 2.5vw, 0.9rem)',
            color: door.color,
            fontWeight: 'bold',
            marginBottom: '0.8rem',
            fontFamily: 'system-ui, sans-serif',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}>
            {door.title}
          </div>
          <div style={{
            fontSize: 'clamp(0.8rem, 3vw, 1rem)',
            color: '#e2e8f0',
            fontFamily: 'Georgia, serif',
            fontStyle: 'italic',
            lineHeight: '1.6',
          }}>
            "{door.message}"
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Barra de progreso (canister de energía)
function EnergyBar({ progress }) {
  return (
    <div style={{
      width: '100%',
      maxWidth: '300px',
      margin: '0 auto 1.5rem',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '0.5rem',
        fontFamily: 'system-ui, sans-serif',
        fontSize: 'clamp(0.7rem, 2vw, 0.85rem)',
        color: '#94a3b8',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
      }}>
        <span>Energia de Amor</span>
        <span style={{ color: '#85E042', fontWeight: 'bold' }}>{Math.round(progress * 100)}%</span>
      </div>
      <div style={{
        width: '100%',
        height: '12px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '999px',
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.1)',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            height: '100%',
            borderRadius: '999px',
            background: progress >= 1
              ? 'linear-gradient(90deg, #85E042, #00d4ff, #ff3366, #9d4edd)'
              : 'linear-gradient(90deg, #85E042, #00d4ff)',
            boxShadow: progress >= 1
              ? '0 0 20px rgba(133,224,66,0.5)'
              : '0 0 10px rgba(133,224,66,0.3)',
          }}
        />
      </div>
    </div>
  );
}

export default function RomanticUI({ view, onReturn }) {
  const [openedDoors, setOpenedDoors] = useState([]);
  const [showFinalLetter, setShowFinalLetter] = useState(false);

  useEffect(() => {
    if (view === 'galaxy') {
      setOpenedDoors([]);
      setShowFinalLetter(false);
    }
  }, [view]);

  // Cuando se abren TODAS las puertas, mostrar la carta final
  useEffect(() => {
    if (openedDoors.length === DOOR_MESSAGES.length && !showFinalLetter) {
      const timer = setTimeout(() => setShowFinalLetter(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [openedDoors, showFinalLetter]);

  const handleOpenDoor = (index) => {
    if (!openedDoors.includes(index)) {
      setOpenedDoors(prev => [...prev, index]);
    }
  };

  const progress = openedDoors.length / DOOR_MESSAGES.length;

  if (view !== 'inside') return null;

  return (
    <div
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(5, 5, 20, 0.95)',
        zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <AnimatePresence mode="wait">
        {!showFinalLetter ? (
          // ===== VISTA 1: LAS PUERTAS =====
          <motion.div
            key="doors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            style={{
              width: '95vw',
              maxWidth: '900px',
              maxHeight: '95vh',
              display: 'flex',
              flexDirection: 'column',
              padding: 'clamp(1rem, 3vw, 2rem)',
              overflowY: 'auto',
            }}
            className="custom-scrollbar"
          >
            {/* Título */}
            <motion.h1
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              style={{
                textAlign: 'center',
                fontSize: 'clamp(1.5rem, 6vw, 2.5rem)',
                fontWeight: '900',
                background: 'linear-gradient(135deg, #85E042, #00d4ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontFamily: 'system-ui, sans-serif',
                marginBottom: '0.3rem',
                lineHeight: 1.2,
              }}
            >
              MONSTERS INC. PRESENTA:
            </motion.h1>
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{
                textAlign: 'center',
                fontSize: 'clamp(0.85rem, 3vw, 1.1rem)',
                color: '#94a3b8',
                fontFamily: 'Georgia, serif',
                fontStyle: 'italic',
                marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
              }}
            >
              Abre cada puerta para descubrir lo que hay detras... 🚪
            </motion.p>

            {/* Barra de energía */}
            <EnergyBar progress={progress} />

            {/* Grid de puertas */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: 'clamp(0.8rem, 2vw, 1.2rem)',
              justifyItems: 'center',
              flex: 1,
            }}>
              {DOOR_MESSAGES.map((door, i) => (
                <DoorCard
                  key={i}
                  door={door}
                  index={i}
                  isOpen={openedDoors.includes(i)}
                  onOpen={handleOpenDoor}
                  totalOpened={openedDoors.length}
                />
              ))}
            </div>

            {/* Indicador de completado */}
            {openedDoors.length === DOOR_MESSAGES.length && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', bounce: 0.5 }}
                style={{
                  textAlign: 'center',
                  marginTop: '1.5rem',
                  fontSize: 'clamp(1rem, 3vw, 1.3rem)',
                  color: '#85E042',
                  fontFamily: 'system-ui, sans-serif',
                  fontWeight: 'bold',
                }}
              >
                ✨ ¡Energia al maximo! Preparando algo especial... ✨
              </motion.div>
            )}
          </motion.div>
        ) : (
          // ===== VISTA 2: LA CARTA FINAL =====
          <motion.div
            key="letter"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: 'spring', damping: 15 }}
            className="custom-scrollbar"
            style={{
              width: '95vw',
              maxWidth: '700px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: 'clamp(2rem, 5vw, 3rem)',
              borderRadius: '24px',
              background: 'linear-gradient(145deg, rgba(10,10,30,0.98), rgba(20,20,50,0.98))',
              border: '1px solid rgba(133,224,66,0.3)',
              boxShadow: '0 30px 60px rgba(0,0,0,0.6), 0 0 80px rgba(133,224,66,0.1), 0 0 80px rgba(0,212,255,0.1)',
            }}
          >
            {/* Encabezado con emoji de Mike */}
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              style={{ textAlign: 'center', marginBottom: 'clamp(1.5rem, 4vw, 2rem)' }}
            >
              <div style={{ fontSize: 'clamp(3rem, 10vw, 5rem)', marginBottom: '0.5rem' }}>👁️💚</div>
              <h1 style={{
                fontSize: 'clamp(2rem, 7vw, 3.5rem)',
                fontWeight: '900',
                background: 'linear-gradient(135deg, #85E042, #00d4ff, #ff3366)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontFamily: 'system-ui, sans-serif',
                lineHeight: 1.1,
                marginBottom: '0.3rem',
              }}>
                PARA TI, JHILDA
              </h1>
              <div style={{
                width: '60px', height: '3px', borderRadius: '2px',
                background: 'linear-gradient(90deg, #85E042, #00d4ff)',
                margin: '0 auto',
              }} />
            </motion.div>

            {/* Cuerpo de la carta */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              <p style={{
                fontSize: 'clamp(1rem, 3.5vw, 1.2rem)', lineHeight: '1.9',
                color: '#cbd5e1', fontFamily: 'Georgia, serif',
                marginBottom: '1.5rem', textIndent: '2rem', textAlign: 'justify',
              }}>
                Desde que te conoci, no he hecho otra cosa mas que pensar en ti. Eres mi "Boo", esa persona especial que aparecio de la nada para poner mi mundo de cabeza, pero de la forma mas hermosa posible. Creo que ahora entiendo perfectamente por que dicen que existe el amor a primera vista.
              </p>
              <p style={{
                fontSize: 'clamp(1rem, 3.5vw, 1.2rem)', lineHeight: '1.9',
                color: '#cbd5e1', fontFamily: 'Georgia, serif',
                marginBottom: '1.5rem', textIndent: '2rem', textAlign: 'justify',
              }}>
                Si Mike Wazowski fue capaz de cruzar puertas entre mundos enteros solo para volver a ver a Boo sonreir, imaginate lo que yo seria capaz de hacer solo por ti. Porque tu felicidad es lo que mas me importa en este y en cualquier otro mundo.
              </p>
              <p style={{
                fontSize: 'clamp(1rem, 3.5vw, 1.2rem)', lineHeight: '1.9',
                color: '#cbd5e1', fontFamily: 'Georgia, serif',
                marginBottom: '2rem', textIndent: '2rem', textAlign: 'justify',
              }}>
                Eres una niña increiblemente hermosa y te mereces todo lo bueno que el universo pueda ofrecer. Tal vez no soy perfecto, pero por ti estoy dispuesto a hacer hasta lo imposible. Te quiero muchisimo, y quiero que lo sepas hoy y siempre.
              </p>
            </motion.div>

            {/* Firma */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              style={{
                textAlign: 'right',
                borderTop: '1px solid rgba(133,224,66,0.2)',
                paddingTop: '1.5rem',
              }}
            >
              <div style={{
                fontStyle: 'italic',
                fontSize: 'clamp(1rem, 3.5vw, 1.2rem)',
                color: '#00d4ff',
                fontFamily: 'Georgia, serif',
                marginBottom: '0.3rem',
              }}>
                Con muchisimo amor,
              </div>
              <div style={{
                fontSize: 'clamp(1.3rem, 5vw, 1.8rem)',
                fontWeight: '900',
                background: 'linear-gradient(135deg, #85E042, #00d4ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontFamily: 'system-ui, sans-serif',
              }}>
                Brayan Padilla 💚
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botón de cierre */}
      <div style={{ position: 'fixed', top: 'clamp(1rem, 3vw, 1.5rem)', right: 'clamp(1rem, 3vw, 1.5rem)', zIndex: 200 }}>
        <button
          onClick={onReturn}
          style={{
            padding: '0.6rem 1.5rem',
            backgroundColor: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '999px',
            cursor: 'pointer',
            fontFamily: 'system-ui, sans-serif',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontSize: '0.75rem',
            fontWeight: '500',
            transition: 'all 0.3s',
          }}
          onMouseOver={e => {
            e.currentTarget.style.backgroundColor = 'rgba(133,224,66,0.3)';
            e.currentTarget.style.borderColor = '#85E042';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseOut={e => {
            e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          ✕ Volver
        </button>
      </div>
    </div>
  );
}
