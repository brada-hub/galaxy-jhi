import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import MikeWazowski from './MikeWazowski';

// Puerta de Monsters Inc más detallada con marco y luz
function MonsterDoor({ position, color, frameColor, rotation = [0, 0, 0], scale = 1, phrase }) {
  const doorRef = useRef();
  const glowRef = useRef();
  const speed = useMemo(() => 0.3 + Math.random() * 0.7, []);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (doorRef.current) {
      const t = state.clock.elapsedTime;
      doorRef.current.position.y = position[1] + Math.sin(t * speed + offset) * 0.3;
      doorRef.current.rotation.y = rotation[1] + Math.sin(t * speed * 0.5 + offset) * 0.1;
    }
    if (glowRef.current) {
      const t = state.clock.elapsedTime;
      glowRef.current.intensity = 2 + Math.sin(t * 2 + offset) * 1;
    }
  });

  return (
    <group ref={doorRef} position={position} rotation={rotation} scale={scale}>
      {/* Marco de la puerta */}
      <mesh position={[0, 0, -0.05]}>
        <boxGeometry args={[1.4, 2.4, 0.1]} />
        <meshStandardMaterial color={frameColor} roughness={0.3} metalness={0.6} />
      </mesh>
      {/* Puerta principal */}
      <mesh>
        <boxGeometry args={[1.1, 2.1, 0.12]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
      </mesh>
      {/* Panel superior */}
      <mesh position={[0, 0.5, 0.07]}>
        <boxGeometry args={[0.85, 0.7, 0.02]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.05} />
      </mesh>
      {/* Panel inferior */}
      <mesh position={[0, -0.5, 0.07]}>
        <boxGeometry args={[0.85, 0.7, 0.02]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.05} />
      </mesh>
      {/* Perilla dorada */}
      <mesh position={[0.4, 0, 0.12]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#ffd700" roughness={0.1} metalness={0.9} />
      </mesh>
      {/* Luz que sale detrás de la puerta */}
      <pointLight ref={glowRef} position={[0, 0, -0.3]} color={color} intensity={2} distance={4} />
      
      {/* Frase flotante encima de la puerta */}
      {phrase && (
        <Text
          position={[0, 1.5, 0]}
          fontSize={0.12}
          maxWidth={1.5}
          textAlign="center"
          color="#ffffff"
          outlineColor="#000000"
          outlineWidth={0.005}
          anchorX="center"
          anchorY="middle"
        >
          {phrase}
          <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
        </Text>
      )}
    </group>
  );
}

// Canister de energía (tanque de gritos/risas) flotante
function EnergyCanister({ position, color = "#00ff88", scale = 0.3 }) {
  const ref = useRef();
  const speed = useMemo(() => 0.5 + Math.random() * 1, []);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime;
      ref.current.rotation.y = t * speed;
      ref.current.position.y = position[1] + Math.sin(t * speed + offset) * 0.5;
    }
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      {/* Cilindro principal */}
      <mesh>
        <cylinderGeometry args={[0.3, 0.3, 1.2, 16]} />
        <meshPhysicalMaterial color={color} transparent opacity={0.7} transmission={0.3} roughness={0.1} metalness={0.2} />
      </mesh>
      {/* Tapa superior */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.1, 16]} />
        <meshStandardMaterial color="#999999" roughness={0.2} metalness={0.8} />
      </mesh>
      {/* Tapa inferior */}
      <mesh position={[0, -0.65, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.1, 16]} />
        <meshStandardMaterial color="#999999" roughness={0.2} metalness={0.8} />
      </mesh>
      {/* Luz interior */}
      <pointLight color={color} intensity={3} distance={3} />
    </group>
  );
}

// Plataforma circular debajo de Mike
function CircularPlatform() {
  const ref = useRef();
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={ref} position={[0, -3.5, 0]}>
      {/* Plataforma principal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[4, 4, 0.2, 64]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.3} metalness={0.7} />
      </mesh>
      {/* Anillo brillante exterior */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.11, 0]}>
        <torusGeometry args={[4, 0.05, 16, 64]} />
        <meshBasicMaterial color="#00d4ff" />
      </mesh>
      {/* Anillo interior */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.11, 0]}>
        <torusGeometry args={[2.5, 0.03, 16, 64]} />
        <meshBasicMaterial color="#85E042" />
      </mesh>
      {/* Logo M (usando un toro para simular la M) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.12, 0]}>
        <ringGeometry args={[1, 1.3, 6]} />
        <meshBasicMaterial color="#9d4edd" transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// Fondo de partículas (NO en forma de corazón, sino un vórtice tipo portal)
function PortalVortex() {
  const ref = useRef();
  const count = 4000;

  const { positions, colors, pointTexture } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    const colorMike = new THREE.Color('#85E042');
    const colorSully = new THREE.Color('#00d4ff');
    const colorDoor = new THREE.Color('#9d4edd');
    const colorWhite = new THREE.Color('#ffffff');
    const colorPink = new THREE.Color('#ff3366');

    for (let i = 0; i < count; i++) {
      // Distribución en espiral / vórtice
      const angle = (i / count) * Math.PI * 20;
      const radius = 2 + (i / count) * 18;
      const height = (Math.random() - 0.5) * 10;
      const wobble = Math.sin(angle * 3) * 0.5;

      pos[i * 3] = Math.cos(angle) * (radius + wobble);
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = Math.sin(angle) * (radius + wobble);

      const cr = Math.random();
      let sc;
      if (cr < 0.15) sc = colorWhite;
      else if (cr < 0.3) sc = colorPink;
      else if (cr < 0.5) sc = colorDoor;
      else if (cr < 0.75) sc = colorSully;
      else sc = colorMike;

      cols[i * 3] = sc.r;
      cols[i * 3 + 1] = sc.g;
      cols[i * 3 + 2] = sc.b;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.5, 'rgba(255,255,255,0.5)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    const texture = new THREE.CanvasTexture(canvas);

    return { positions: pos, colors: cols, pointTexture: texture };
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={ref}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          map={pointTexture}
          alphaTest={0.01}
          vertexColors={true}
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function MonsterScene({ onClick }) {
  const sceneRef = useRef();

  // Frases románticas para poner en las puertas
  const doorPhrases = [
    "me haces sentir cosas\nque nunca habia sentido",
    "tu sonrisa arregla\ncualquier mal dia",
    "mi plan favorito\nes estar contigo",
    "tu tan perfecta\ny yo tan enamorado",
    "que bonito se volvio\nmi mundo contigo",
    "eres mi casualidad\nmas bonita",
    "no me cansaria\nde mirarte",
    "me haces sentir\nque todo es posible",
  ];

  // Puertas distribuidas en círculo alrededor de Mike
  const doors = useMemo(() => {
    const doorColors = [
      { color: '#4169E1', frame: '#2a4a9e' }, // Azul (Sully)
      { color: '#ff6b9d', frame: '#c94d76' }, // Rosa
      { color: '#9d4edd', frame: '#6d35a0' }, // Morado (Randall)
      { color: '#ff8c42', frame: '#c96a2f' }, // Naranja
      { color: '#00c9a7', frame: '#008b76' }, // Teal
      { color: '#ffd93d', frame: '#c4a72e' }, // Amarillo
      { color: '#85E042', frame: '#5ea02d' }, // Verde (Mike)
      { color: '#ff3366', frame: '#b82249' }, // Rojo
    ];

    return doorColors.map((dc, i) => {
      const angle = (i / doorColors.length) * Math.PI * 2;
      const radius = 8;
      return {
        position: [
          Math.cos(angle) * radius,
          -0.5 + Math.sin(i * 1.5) * 1.5,
          Math.sin(angle) * radius
        ],
        rotation: [0, -angle + Math.PI, 0],
        color: dc.color,
        frameColor: dc.frame,
        scale: 0.8 + Math.random() * 0.4,
        phrase: doorPhrases[i],
      };
    });
  }, []);

  // Canisters de energía dispersos
  const canisters = useMemo(() => {
    return Array.from({ length: 15 }).map(() => {
      const angle = Math.random() * Math.PI * 2;
      const radius = 5 + Math.random() * 10;
      const colors = ['#00ff88', '#00d4ff', '#ff3366', '#85E042', '#9d4edd'];
      return {
        position: [
          Math.cos(angle) * radius,
          -2 + Math.random() * 6,
          Math.sin(angle) * radius
        ],
        color: colors[Math.floor(Math.random() * colors.length)],
        scale: 0.2 + Math.random() * 0.3,
      };
    });
  }, []);

  return (
    <group
      ref={sceneRef}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}
    >
      {/* Vórtice de partículas (reemplaza la galaxia) */}
      <PortalVortex />

      {/* Mike Wazowski en el centro, jugando con el corazón */}
      <MikeWazowski position={[0, -1.5, 0]} scale={1.2} />

      {/* Plataforma debajo de Mike */}
      <CircularPlatform />

      {/* Puertas de Monsters Inc alrededor de Mike */}
      {doors.map((door, i) => (
        <MonsterDoor
          key={`door-${i}`}
          position={door.position}
          rotation={door.rotation}
          color={door.color}
          frameColor={door.frameColor}
          scale={door.scale}
          phrase={door.phrase}
        />
      ))}

      {/* Canisters de energía flotando */}
      {canisters.map((can, i) => (
        <EnergyCanister
          key={`canister-${i}`}
          position={can.position}
          color={can.color}
          scale={can.scale}
        />
      ))}

      {/* Iluminación dramática */}
      <pointLight position={[0, 5, 0]} color="#85E042" intensity={4} distance={20} />
      <pointLight position={[5, 2, 5]} color="#00d4ff" intensity={3} distance={15} />
      <pointLight position={[-5, 2, -5]} color="#9d4edd" intensity={3} distance={15} />
      <pointLight position={[0, -2, 5]} color="#ff3366" intensity={2} distance={10} />
    </group>
  );
}
