import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';

export default function CameraController({ view, onAnimationComplete }) {
  const { camera } = useThree();

  useEffect(() => {
    if (view === "inside") {
      // Animar la cámara para que entre suavemente al centro del corazón
      gsap.to(camera.position, {
        x: 0,
        y: 0,
        z: 0.1, // Cerca del origen (0,0,0) pero sin atravesarlo por completo para no perder la vista
        duration: 1.5,
        ease: "power3.inOut",
        onComplete: onAnimationComplete
      });
      // Enderezar la rotación de la cámara para la vista interior
      gsap.to(camera.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.5,
        ease: "power3.inOut"
      });
    } else {
      // Determinar la distancia adecuada basada en el tamaño de la pantalla (responsivo)
      const isMobile = window.innerWidth < 768;
      const targetZ = isMobile ? 18 : 10;

      // Regresar la cámara a la vista general de la galaxia
      gsap.to(camera.position, {
        x: 0,
        y: 0,
        z: targetZ,
        duration: 2,
        ease: "power3.inOut",
        onComplete: onAnimationComplete
      });
      gsap.to(camera.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 2,
        ease: "power3.inOut"
      });
    }
  }, [view, camera, onAnimationComplete]);

  return null;
}
