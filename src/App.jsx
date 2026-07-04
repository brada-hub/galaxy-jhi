import { useState, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars, OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import HeartGalaxy from './components/HeartGalaxy';
import CameraController from './components/CameraController';
import RomanticUI from './components/RomanticUI';
import './index.css'; // Asegura que se importen los estilos globales

export default function App() {
  const [view, setView] = useState('galaxy');
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasStarted, setHasStarted] = useState(false); // Nuevo estado para la pantalla de inicio

  const handleGoInside = useCallback(() => {
    setView('inside');
    setIsAnimating(true);
  }, []);

  const handleReturn = useCallback(() => {
    setView('galaxy');
    setIsAnimating(true);
  }, []);

  const handleAnimationComplete = useCallback(() => {
    setIsAnimating(false);
  }, []);

  const handleStart = () => {
    setHasStarted(true);
    // Buscar el elemento de audio y reproducirlo
    const audioEl = document.getElementById('bg-music');
    if (audioEl) {
      audioEl.play().catch(err => console.log("Error al reproducir audio:", err));
    }
  };

  return (
    <>
      {/* Elemento de Audio Oculto */}
      <audio id="bg-music" src="/luna-zoe.mp3" loop />

      {/* Pantalla de Inicio (Requerida por los navegadores para permitir el audio) */}
      {!hasStarted && (
        <div 
          style={{ 
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            zIndex: 9999999, backgroundColor: '#050510',
            padding: '2rem', textAlign: 'center'
          }}
        >
          <h1 style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(2rem, 8vw, 3.5rem)', color: '#ffb3c6', marginBottom: '2rem', lineHeight: '1.3' }}>
            Un pequeño universo para Jhilda
          </h1>
          <p style={{ fontFamily: 'system-ui, sans-serif', color: '#cbd5e1', marginBottom: '3rem', fontSize: 'clamp(0.9rem, 4vw, 1.2rem)' }}>
            Asegúrate de encender tu volumen <span style={{fontSize: '1.2em'}}>🔊</span>
          </p>
          <button 
            onClick={handleStart}
            style={{ 
              padding: 'clamp(0.8rem, 3vw, 1rem) clamp(2rem, 6vw, 3rem)', 
              backgroundColor: '#ff0a54', color: 'white', 
              border: 'none', borderRadius: '999px', 
              fontSize: 'clamp(1rem, 4vw, 1.2rem)', cursor: 'pointer',
              textTransform: 'uppercase', letterSpacing: '0.1em', 
              boxShadow: '0 0 30px rgba(255,10,84,0.4)',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 0 40px rgba(255,10,84,0.6)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 0 30px rgba(255,10,84,0.4)';
            }}
          >
            Entrar
          </button>
        </div>
      )}

      {/* El canvas solo se muestra cuando ya inició */}
      {hasStarted && (
        <>
          <Canvas style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh' }}>
            <color attach="background" args={['#050510']} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            
            <Stars radius={100} depth={50} count={6000} factor={4} saturation={0} fade speed={1} />
            
            {/* El grupo 3D de partículas y textos */}
            <HeartGalaxy onClick={handleGoInside} />

            {/* Efectos de Postprocesado (Cinemático) */}
            <EffectComposer disableNormalPass>
              <Bloom luminanceThreshold={0.2} mipmapBlur intensity={1.5} />
              <Vignette eskil={false} offset={0.1} darkness={1.1} />
            </EffectComposer>

            {/* Controlador de Cámara Animado con GSAP */}
            <CameraController view={view} onAnimationComplete={handleAnimationComplete} />

            {/* Controles de órbita */}
            <OrbitControls 
              enableZoom={true}
              minDistance={3}
              maxDistance={30}
              enablePan={false}
              enabled={view === 'galaxy' && !isAnimating}
            />
          </Canvas>

          {/* Interfaz de Usuario 2D (Carta de amor superpuesta) */}
          <RomanticUI view={view} onReturn={handleReturn} />
        </>
      )}
    </>
  );
}
