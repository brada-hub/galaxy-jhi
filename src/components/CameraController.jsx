import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';

export default function CameraController({ view, onAnimationComplete }) {
  const { camera } = useThree();

  useEffect(() => {
    if (view === "inside") {
      // Zoom suave al centro de la escena (cerca de Mike)
      gsap.to(camera.position, {
        x: 0,
        y: 0,
        z: 2,
        duration: 1.8,
        ease: "power3.inOut",
        onComplete: onAnimationComplete
      });
      gsap.to(camera.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.8,
        ease: "power3.inOut"
      });
    } else {
      // Vista general: un poco más arriba y lejos para ver toda la escena
      const isMobile = window.innerWidth < 768;
      const targetZ = isMobile ? 16 : 12;
      const targetY = isMobile ? 3 : 2;

      gsap.to(camera.position, {
        x: 0,
        y: targetY,
        z: targetZ,
        duration: 2.5,
        ease: "power3.inOut",
        onComplete: onAnimationComplete
      });
      gsap.to(camera.rotation, {
        x: -0.15,
        y: 0,
        z: 0,
        duration: 2.5,
        ease: "power3.inOut"
      });
    }
  }, [view, camera, onAnimationComplete]);

  return null;
}
