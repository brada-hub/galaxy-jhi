import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ITEMS = [
  { id: 'heart', emoji: '💖', message: 'Me encanta la forma en la que sonríes.' },
  { id: 'bear', emoji: '🧸', message: 'Tienes una esencia súper tierna que me fascina.' },
  { id: 'flower', emoji: '🌸', message: 'Hay una magia única en ti que ilumina todo.' },
  { id: 'star', emoji: '✨', message: 'Cada vez que hablamos, haces mi día más brillante.' },
  { id: 'letter', emoji: '💌', message: 'No quería dejar pasar la oportunidad de decirte lo especial que eres para mí.' },
];

export default function RomanticUI({ view, onReturn }) {
  const constraintsRef = useRef(null);
  const slotRefs = useRef([]);
  
  // Estado para saber cuáles figuras ya fueron colocadas correctamente
  const [unlocked, setUnlocked] = useState([false, false, false, false, false]);

  // Resetear el juego cuando se sale de la carta
  useEffect(() => {
    if (view === 'galaxy') {
      setUnlocked([false, false, false, false, false]);
    }
  }, [view]);

  const handleDragEnd = (index, event, info) => {
    if (unlocked[index]) return;

    const slotEl = slotRefs.current[index];
    if (!slotEl) return;

    const slotRect = slotEl.getBoundingClientRect();
    const pointerX = info.point.x;
    const pointerY = info.point.y;

    // Área de colisión (Hitbox expandido para que sea más fácil acertar)
    const padding = 30;
    
    if (
      pointerX >= slotRect.left - padding &&
      pointerX <= slotRect.right + padding &&
      pointerY >= slotRect.top - padding &&
      pointerY <= slotRect.bottom + padding
    ) {
      // ¡El usuario acertó!
      setUnlocked(prev => {
        const newArr = [...prev];
        newArr[index] = true;
        return newArr;
      });
    }
  };

  const allUnlocked = unlocked.every(Boolean);

  if (view !== 'inside') return null;

  return (
    <div 
      style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
        backgroundColor: 'rgba(0,0,0,0.85)', 
        zIndex: 50, 
        display: 'flex', alignItems: 'center', justifyContent: 'center' 
      }}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ type: 'spring', damping: 20 }}
      >
        {/* El Área de la Carta / Tablero del Juego */}
        <div 
          ref={constraintsRef}
          className="relative flex flex-col"
          style={{
            backgroundColor: '#fcfaf5', 
            width: '95vw',
            maxWidth: '800px',
            height: '90vh',
            maxHeight: '900px',
            borderRadius: '12px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(255, 100, 150, 0.2)',
            padding: 'clamp(1rem, 5vw, 2.5rem)',
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px)',
            backgroundSize: '100% 2rem',
            overflow: 'hidden'
          }}
        >
        
        {!allUnlocked ? (
          // ----------------------------------------------------
          // VISTA 1: EL ROMPECABEZAS
          // ----------------------------------------------------
          <>
            {/* Encabezado Gigante y Notorio */}
            <div style={{ textAlign: 'center', marginBottom: 'clamp(1rem, 3vw, 1.5rem)', marginTop: '-0.5rem' }}>
              <h1 style={{ 
                fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', 
                fontFamily: '"Comic Sans MS", cursive, sans-serif', 
                color: '#ff0a54', 
                margin: 0,
                textShadow: '3px 3px 15px rgba(255,10,84,0.4)',
                lineHeight: '1',
                fontWeight: 'bold',
                transform: 'rotate(-2deg)'
              }}>
                ¡TE QUIERO JHILDA!
              </h1>
            </div>
            
            <p style={{ fontSize: 'clamp(0.95rem, 3vw, 1.15rem)', lineHeight: '1.6', fontFamily: 'Georgia, serif', color: '#334155', marginBottom: 'clamp(1rem, 4vw, 2rem)', textAlign: 'center' }}>
              Tengo muchas cosas que decirte, pero pensé que sería más especial si las descubres tú misma. 
              <strong> Arrastra cada figura a su lugar correspondiente para descubrir lo que siento por ti...</strong>
            </p>

            {/* Lista de Huequitos (Slots) y Mensajes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(0.8rem, 2vw, 1.2rem)', flexGrow: 1, overflowY: 'auto', paddingBottom: '120px' }} className="custom-scrollbar">
              {ITEMS.map((item, i) => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 'clamp(0.5rem, 2vw, 1.5rem)' }}>
                  {/* El Huequito (Slot) */}
                  <div 
                    ref={el => slotRefs.current[i] = el}
                    style={{ 
                      width: 'clamp(50px, 12vw, 70px)', height: 'clamp(50px, 12vw, 70px)', 
                      minWidth: 'clamp(50px, 12vw, 70px)',
                      border: unlocked[i] ? 'none' : '3px dashed #cbd5e1', 
                      borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      backgroundColor: unlocked[i] ? 'transparent' : '#f8fafc',
                      fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
                      transition: 'all 0.5s ease',
                      position: 'relative'
                    }}
                  >
                    {/* Si está desbloqueado, mostramos el emoji con una animación de aparición */}
                    {unlocked[i] ? (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.6 }}>
                        {item.emoji}
                      </motion.div>
                    ) : (
                      <span style={{opacity: 0.2}}>{item.emoji}</span>
                    )}
                  </div>
                  
                  {/* Mensaje oculto */}
                  <div style={{ flexGrow: 1 }}>
                    {unlocked[i] ? (
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        transition={{ duration: 0.8 }}
                        style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(0.9rem, 3.5vw, 1.25rem)', color: '#1e293b', fontStyle: 'italic', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '0.5rem' }}
                      >
                        "{item.message}"
                      </motion.div>
                    ) : (
                      <div style={{ width: '80%', height: '1rem', backgroundColor: '#e2e8f0', borderRadius: '4px', opacity: 0.5 }}></div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Zona inferior de Stickers Draggables */}
            <motion.div 
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ 
                position: 'absolute', 
                bottom: '0', left: '0', right: '0', 
                height: 'clamp(70px, 15vh, 100px)', 
                backgroundColor: 'rgba(255,255,255,0.95)', 
                borderTop: '1px solid #e2e8f0',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-evenly', 
                zIndex: 100,
                boxShadow: '0 -10px 15px -3px rgba(0,0,0,0.05)'
              }}
            >
              {ITEMS.map((item, i) => {
                if (unlocked[i]) return <div key={item.id} style={{ width: 'clamp(2rem, 10vw, 4rem)' }} />;

                return (
                  <motion.div
                    key={item.id}
                    drag
                    dragSnapToOrigin={true}
                    onDragEnd={(e, info) => handleDragEnd(i, e, info)}
                    whileDrag={{ scale: 1.5, zIndex: 1000, cursor: 'grabbing' }}
                    whileHover={{ scale: 1.2 }}
                    style={{ fontSize: 'clamp(2rem, 8vw, 3rem)', cursor: 'grab', userSelect: 'none', zIndex: 100 }}
                  >
                    {item.emoji}
                  </motion.div>
                );
              })}
            </motion.div>
          </>
        ) : (
          // ----------------------------------------------------
          // VISTA 2: LA CARTA FINAL (Cuando se desbloquea todo)
          // ----------------------------------------------------
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="custom-scrollbar"
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'center', 
              height: '100%', 
              fontFamily: 'Georgia, serif', 
              color: '#334155',
              overflowY: 'auto',
              padding: '1rem 0'
            }}
          >
            <div style={{ margin: 'auto 0' }}>
              <h1 style={{ 
                fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', 
                fontFamily: '"Comic Sans MS", cursive, sans-serif', 
                color: '#ff0a54', 
                margin: '0 0 clamp(1.5rem, 5vw, 2.5rem) 0',
                textShadow: '3px 3px 15px rgba(255,10,84,0.4)',
                lineHeight: '1',
                fontWeight: 'bold',
                textAlign: 'center',
                transform: 'rotate(-2deg)'
              }}>
                ¡TE QUIERO JHILDA!
              </h1>
              
              <p style={{ fontSize: 'clamp(1rem, 4vw, 1.35rem)', lineHeight: '1.8', marginBottom: 'clamp(1rem, 4vw, 1.5rem)', textIndent: 'clamp(1rem, 5vw, 2rem)', textAlign: 'justify' }}>
                Desde que te conocí, no he hecho otra cosa más que pensar en ti; no sales de mi mente ni por un solo segundo. Nunca me había sentido de este modo... Creo que ahora entiendo perfectamente por qué dicen que existe el amor a primera vista. Yo soy testigo de ello, porque me pasó contigo.
              </p>
              <p style={{ fontSize: 'clamp(1rem, 4vw, 1.35rem)', lineHeight: '1.8', marginBottom: 'clamp(2rem, 6vw, 3rem)', textIndent: 'clamp(1rem, 5vw, 2rem)', textAlign: 'justify' }}>
                Eres una niña increíblemente hermosa en todos los aspectos y te mereces lo mejor que este mundo pueda ofrecer. Tal vez no soy perfecto, pero por ti estoy dispuesto a hacer hasta lo imposible para que siempre estés bien, porque tu felicidad es lo que más me importa.
              </p>
              <div style={{ textAlign: 'right', fontStyle: 'italic', fontSize: 'clamp(1.1rem, 4.5vw, 1.5rem)', color: '#be185d' }}>
                Con muchísimo amor,<br/>
                <strong style={{ fontSize: 'clamp(1.3rem, 5.5vw, 1.8rem)' }}>Atte: Brayan Padilla</strong>
              </div>
            </div>
          </motion.div>
        )}

        {/* Botón de cierre estático por encima de todo */}
        <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', zIndex: 200 }}>
          <button 
            onClick={onReturn}
            style={{ 
              padding: '0.6rem 1.5rem', 
              backgroundColor: '#0f172a', 
              color: 'white', 
              border: 'none', 
              borderRadius: '999px', 
              cursor: 'pointer', 
              fontFamily: 'system-ui, sans-serif', 
              textTransform: 'uppercase', 
              letterSpacing: '0.1em', 
              fontSize: '0.75rem', 
              fontWeight: '500', 
              boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
              transition: 'transform 0.2s, background-color 0.2s'
            }}
            onMouseOver={e => {
              e.currentTarget.style.backgroundColor = '#ff0a54';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.backgroundColor = '#0f172a';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Cerrar
          </button>
        </div>

      </div>
      </motion.div>
    </div>
  );
}
