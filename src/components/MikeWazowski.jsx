import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Center } from '@react-three/drei';
import * as THREE from 'three';

// Corazón 3D con brillo
function Heart3D({ scale = 1, color = "#ff0a54", emissiveIntensity = 2 }) {
  const heartShape = useMemo(() => {
    const x = 0, y = 0;
    const shape = new THREE.Shape();
    shape.moveTo(x + 5, y + 5);
    shape.bezierCurveTo(x + 5, y + 5, x + 4, y, x, y);
    shape.bezierCurveTo(x - 6, y, x - 6, y + 7, x - 6, y + 7);
    shape.bezierCurveTo(x - 6, y + 11, x - 3, y + 15.4, x + 5, y + 19);
    shape.bezierCurveTo(x + 12, y + 15.4, x + 16, y + 11, x + 16, y + 7);
    shape.bezierCurveTo(x + 16, y + 7, x + 16, y, x + 10, y);
    shape.bezierCurveTo(x + 7, y, x + 5, y + 5, x + 5, y + 5);
    return shape;
  }, []);

  const extrudeSettings = {
    depth: 4,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 2,
    bevelSize: 1.5,
    bevelThickness: 1.5,
  };

  return (
    <Center>
      <mesh scale={scale * 0.04} rotation={[Math.PI, 0, 0]}>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <meshPhysicalMaterial
          color="#ff2060"
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          metalness={0.15}
          roughness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Center>
  );
}

// Partículas rosa/rojo que explotan cada ciclo
function HeartBurstParticles() {
  const ref = useRef();
  const count = 40;

  const { positions, velocities, lifetimes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = [];
    const life = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = 0;
      pos[i * 3 + 1] = 0;
      pos[i * 3 + 2] = 0;
      vel.push(new THREE.Vector3(
        (Math.random() - 0.5) * 4,
        Math.random() * 3 + 1,
        (Math.random() - 0.5) * 4
      ));
      life[i] = 0;
    }
    return { positions: pos, velocities: vel, lifetimes: life };
  }, []);

  const burstTime = useRef(-10);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const geo = ref.current.geometry;
    const posAttr = geo.attributes.position;
    const t = state.clock.elapsedTime;

    const cyclePhase = ((t % 4) / 4);
    if (cyclePhase < 0.05 && t - burstTime.current > 3.5) {
      burstTime.current = t;
      for (let i = 0; i < count; i++) {
        posAttr.setXYZ(i, 0, 1.5, 0);
        lifetimes[i] = 1.0;
        velocities[i].set(
          (Math.random() - 0.5) * 6,
          Math.random() * 5 + 2,
          (Math.random() - 0.5) * 6
        );
      }
    }

    for (let i = 0; i < count; i++) {
      if (lifetimes[i] > 0) {
        lifetimes[i] -= delta * 0.5;
        const x = posAttr.getX(i) + velocities[i].x * delta;
        const y = posAttr.getY(i) + velocities[i].y * delta;
        const z = posAttr.getZ(i) + velocities[i].z * delta;
        velocities[i].y -= delta * 3;
        posAttr.setXYZ(i, x, y, z);
      }
    }
    posAttr.needsUpdate = true;
  });

  const pointTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 32; canvas.height = 32;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.4, 'rgba(255,100,150,0.8)');
    grad.addColorStop(1, 'rgba(255,50,100,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(canvas);
  }, []);

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.2}
        map={pointTex}
        color="#ff5588"
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

// Dedito individual (3 esferitas = dedo)
function Finger({ position, rotation = [0, 0, 0], color }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <capsuleGeometry args={[0.03, 0.08, 4, 8]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
    </group>
  );
}

// Mano con deditos
function HandWithFingers({ handRef, position, color, side = 'left' }) {
  const dir = side === 'left' ? -1 : 1;
  return (
    <group ref={handRef} position={position}>
      {/* Palma */}
      <mesh>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      {/* 4 deditos */}
      <Finger position={[dir * 0.08, 0.12, 0.04]} rotation={[0.2, 0, dir * 0.3]} color={color} />
      <Finger position={[dir * 0.03, 0.14, 0.06]} rotation={[0.3, 0, dir * 0.1]} color={color} />
      <Finger position={[-dir * 0.03, 0.14, 0.06]} rotation={[0.3, 0, -dir * 0.1]} color={color} />
      <Finger position={[-dir * 0.08, 0.12, 0.04]} rotation={[0.2, 0, -dir * 0.3]} color={color} />
    </group>
  );
}

export default function MikeWazowski({ position = [0, 0, 0], scale = 1 }) {
  const mikeRef = useRef();
  const eyeRef = useRef();
  const pupilRef = useRef();
  const heartRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const leftHandRef = useRef();
  const rightHandRef = useRef();
  const bodyRef = useRef();
  const topLidRef = useRef();
  const bottomLidRef = useRef();

  const mikeGreen = "#6BBF3B";
  const mikeGreenLight = "#7dd34e";
  const mikeGreenDark = "#4A8A2A";
  const hornColor = "#e6dec3";

  useFrame((state) => {
    if (!mikeRef.current) return;
    const t = state.clock.elapsedTime;

    const cycle = t % 4;

    // === Cuerpo: balanceo lateral + rebote ===
    if (bodyRef.current) {
      bodyRef.current.rotation.z = Math.sin(t * 3) * 0.08;
      bodyRef.current.position.y = Math.abs(Math.sin(t * 4)) * 0.1;
    }

    // === Ojo: sigue el corazón + parpadeo ===
    if (eyeRef.current) {
      if (cycle < 2) {
        eyeRef.current.rotation.x = -0.3 * Math.sin(cycle * Math.PI / 2);
        eyeRef.current.position.y = 0.35 + Math.sin(cycle * Math.PI / 2) * 0.05;
      } else {
        eyeRef.current.rotation.x = 0;
        eyeRef.current.position.y = 0.35;
      }
      eyeRef.current.position.x = Math.sin(t * 0.8) * 0.05;
    }

    // === Pupila: mira la dirección del corazón ===
    if (pupilRef.current) {
      if (cycle < 3) {
        pupilRef.current.position.y = Math.sin(cycle * Math.PI / 3) * 0.08;
      } else {
        pupilRef.current.position.y = 0;
      }
      pupilRef.current.position.x = Math.sin(t * 0.8) * 0.04;
    }

    // === Párpados: parpadeo cada ~3.5 segundos ===
    if (topLidRef.current && bottomLidRef.current) {
      const blinkCycle = t % 3.5;
      let lidClose = 0;
      if (blinkCycle > 3.2 && blinkCycle < 3.5) {
        const p = (blinkCycle - 3.2) / 0.3;
        lidClose = p < 0.5 ? p * 2 : (1 - p) * 2;
      }
      topLidRef.current.position.y = 0.35 + lidClose * -0.15;
      topLidRef.current.scale.y = 1 + lidClose * 0.5;
      bottomLidRef.current.position.y = -0.35 + lidClose * 0.1;
    }

    // === Corazón: trayectoria parabólica ===
    if (heartRef.current) {
      let heartY, heartRotZ, heartScale;
      if (cycle < 1) {
        const p = cycle;
        heartY = p * 3.5;
        heartRotZ = p * Math.PI * 2;
        heartScale = 1 + p * 0.3;
      } else if (cycle < 2) {
        const p = cycle - 1;
        heartY = 3.5 - p * 1;
        heartRotZ = Math.PI * 2 + p * Math.PI * 3;
        heartScale = 1.3 - p * 0.1;
      } else if (cycle < 3) {
        const p = cycle - 2;
        heartY = 2.5 - p * 2.5;
        heartRotZ = Math.PI * 5 + p * Math.PI * 2;
        heartScale = 1.2 - p * 0.3;
      } else {
        const p = cycle - 3;
        heartY = 0;
        heartRotZ = 0;
        heartScale = 0.9 + Math.sin(p * Math.PI * 6) * 0.15;
      }

      heartRef.current.position.y = heartY;
      heartRef.current.position.x = Math.sin(cycle * Math.PI) * 0.5;
      heartRef.current.rotation.z = heartRotZ;
      heartRef.current.rotation.x = Math.sin(t * 2) * 0.3;
      heartRef.current.scale.setScalar(heartScale);
    }

    // === Brazos: siguen el corazón ===
    if (leftArmRef.current && rightArmRef.current) {
      if (cycle < 1) {
        const p = cycle;
        leftArmRef.current.rotation.z = -0.6 - p * 1.5;
        rightArmRef.current.rotation.z = 0.6 + p * 1.5;
        leftArmRef.current.rotation.x = -p * 0.5;
        rightArmRef.current.rotation.x = -p * 0.5;
      } else if (cycle < 3) {
        const wave = Math.sin((cycle - 1) * Math.PI * 2) * 0.2;
        leftArmRef.current.rotation.z = -2.1 + wave;
        rightArmRef.current.rotation.z = 2.1 - wave;
        leftArmRef.current.rotation.x = -0.5;
        rightArmRef.current.rotation.x = -0.5;
      } else {
        const p = cycle - 3;
        leftArmRef.current.rotation.z = -2.1 + p * 1.2;
        rightArmRef.current.rotation.z = 2.1 - p * 1.2;
        leftArmRef.current.rotation.x = -0.5 + p * 0.5;
        rightArmRef.current.rotation.x = -0.5 + p * 0.5;
      }
    }

    // === Manos ===
    if (leftHandRef.current && rightHandRef.current) {
      if (cycle < 1) {
        leftHandRef.current.position.set(-1.0, 0.5 + cycle * 1.5, 0.6);
        rightHandRef.current.position.set(1.0, 0.5 + cycle * 1.5, 0.6);
      } else if (cycle < 3) {
        leftHandRef.current.position.set(-1.0, 2.0 + Math.sin(cycle * 2) * 0.3, 0.6);
        rightHandRef.current.position.set(1.0, 2.0 + Math.sin(cycle * 2) * 0.3, 0.6);
      } else {
        const p = cycle - 3;
        leftHandRef.current.position.set(-0.6 + p * 0.2, 0.5, 0.8);
        rightHandRef.current.position.set(0.6 - p * 0.2, 0.5, 0.8);
      }
    }

    // === Piernas: caminata juguetona ===
    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = Math.sin(t * 6) * 0.3;
      rightLegRef.current.rotation.x = -Math.sin(t * 6) * 0.3;
    }
  });

  return (
    <group position={position} scale={scale} ref={mikeRef}>
      <group ref={bodyRef}>

        {/* ===== CUERPO PRINCIPAL ===== */}
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[1.2, 64, 64]} />
          <meshPhysicalMaterial
            color={mikeGreen}
            roughness={0.3}
            metalness={0.02}
            clearcoat={0.3}
            clearcoatRoughness={0.4}
          />
        </mesh>

        {/* Panza (zona más clara) */}
        <mesh position={[0, -0.15, 0.85]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshPhysicalMaterial
            color={mikeGreenLight}
            roughness={0.35}
            clearcoat={0.2}
            clearcoatRoughness={0.5}
          />
        </mesh>

        {/* Mejillitas rosadas */}
        <mesh position={[-0.55, -0.15, 0.85]} rotation={[0, -0.5, 0]}>
          <circleGeometry args={[0.18, 32]} />
          <meshBasicMaterial color="#ff9999" transparent opacity={0.25} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.55, -0.15, 0.85]} rotation={[0, 0.5, 0]}>
          <circleGeometry args={[0.18, 32]} />
          <meshBasicMaterial color="#ff9999" transparent opacity={0.25} side={THREE.DoubleSide} />
        </mesh>

        {/* ===== OJO GIGANTE ===== */}
        <group ref={eyeRef} position={[0, 0.35, 0.9]}>
          {/* Borde del ojo / Párpado exterior */}
          <mesh>
            <sphereGeometry args={[0.65, 64, 64]} />
            <meshPhysicalMaterial color={mikeGreenDark} roughness={0.25} clearcoat={0.5} clearcoatRoughness={0.3} />
          </mesh>

          {/* Globo ocular blanco con volumen real */}
          <mesh position={[0, 0, 0.12]}>
            <sphereGeometry args={[0.54, 64, 64]} />
            <meshPhysicalMaterial
              color="#ffffff"
              roughness={0.02}
              metalness={0.0}
              clearcoat={1}
              clearcoatRoughness={0.05}
            />
          </mesh>

          {/* Iris 3D (esfera aplastada, NO un circle plano) */}
          <group ref={pupilRef}>
            <mesh position={[0, 0, 0.55]}>
              <sphereGeometry args={[0.24, 48, 48]} />
              <meshPhysicalMaterial
                color="#1fa87a"
                roughness={0.15}
                metalness={0.1}
                clearcoat={0.8}
                clearcoatRoughness={0.1}
              />
            </mesh>

            {/* Anillo exterior del iris (más oscuro) */}
            <mesh position={[0, 0, 0.56]}>
              <torusGeometry args={[0.22, 0.03, 16, 48]} />
              <meshStandardMaterial color="#0d7a5a" roughness={0.3} />
            </mesh>

            {/* Pupila 3D */}
            <mesh position={[0, 0, 0.7]}>
              <sphereGeometry args={[0.13, 32, 32]} />
              <meshStandardMaterial color="#050505" roughness={0.05} metalness={0.1} />
            </mesh>
          </group>

          {/* Brillo especular grande */}
          <mesh position={[0.1, 0.1, 0.73]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          {/* Brillo especular pequeño */}
          <mesh position={[-0.07, -0.05, 0.72]}>
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>

          {/* Párpado superior animado */}
          <mesh ref={topLidRef} position={[0, 0.35, 0.3]}>
            <sphereGeometry args={[0.45, 32, 32, 0, Math.PI * 2, 0, Math.PI / 3]} />
            <meshPhysicalMaterial color={mikeGreenDark} roughness={0.25} clearcoat={0.5} side={THREE.DoubleSide} />
          </mesh>

          {/* Párpado inferior */}
          <mesh ref={bottomLidRef} position={[0, -0.35, 0.3]} rotation={[Math.PI, 0, 0]}>
            <sphereGeometry args={[0.4, 32, 32, 0, Math.PI * 2, 0, Math.PI / 5]} />
            <meshPhysicalMaterial color={mikeGreenDark} roughness={0.25} clearcoat={0.5} side={THREE.DoubleSide} />
          </mesh>
        </group>

        {/* ===== BOCA SONRIENTE ===== */}
        <mesh position={[0, -0.5, 1.0]} rotation={[0.3, 0, 0]}>
          <torusGeometry args={[0.35, 0.045, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#2a1a0a" />
        </mesh>
        {/* Interior de la boca */}
        <mesh position={[0, -0.55, 0.95]} rotation={[0.3, 0, 0]}>
          <sphereGeometry args={[0.25, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 3]} />
          <meshStandardMaterial color="#4a1020" roughness={0.8} side={THREE.DoubleSide} />
        </mesh>
        {/* Dientes más detallados */}
        {[-0.22, -0.1, 0.02, 0.14, 0.24].map((xPos, i) => (
          <mesh key={`tooth-${i}`} position={[xPos, -0.5, 1.08]} rotation={[0.3, 0, 0]}>
            <boxGeometry args={[0.07, 0.07, 0.03]} />
            <meshPhysicalMaterial color="#f8f4e8" roughness={0.2} clearcoat={0.5} />
          </mesh>
        ))}

        {/* ===== CUERNOS ===== */}
        <group position={[-0.3, 1.2, -0.1]} rotation={[0.2, 0, 0.35]}>
          <mesh>
            <coneGeometry args={[0.09, 0.4, 16]} />
            <meshPhysicalMaterial color={hornColor} roughness={0.4} clearcoat={0.3} />
          </mesh>
          {/* Punta del cuerno (más clara) */}
          <mesh position={[0, 0.18, 0]}>
            <coneGeometry args={[0.04, 0.12, 12]} />
            <meshStandardMaterial color="#f5eed9" roughness={0.3} />
          </mesh>
        </group>
        <group position={[0.3, 1.2, -0.1]} rotation={[0.2, 0, -0.35]}>
          <mesh>
            <coneGeometry args={[0.09, 0.4, 16]} />
            <meshPhysicalMaterial color={hornColor} roughness={0.4} clearcoat={0.3} />
          </mesh>
          <mesh position={[0, 0.18, 0]}>
            <coneGeometry args={[0.04, 0.12, 12]} />
            <meshStandardMaterial color="#f5eed9" roughness={0.3} />
          </mesh>
        </group>

        {/* ===== BRAZOS ===== */}
        <group position={[-1.15, 0.1, 0.3]} ref={leftArmRef}>
          <mesh>
            <capsuleGeometry args={[0.07, 0.75, 8, 16]} />
            <meshPhysicalMaterial color={mikeGreen} roughness={0.3} clearcoat={0.2} />
          </mesh>
        </group>
        <group position={[1.15, 0.1, 0.3]} ref={rightArmRef}>
          <mesh>
            <capsuleGeometry args={[0.07, 0.75, 8, 16]} />
            <meshPhysicalMaterial color={mikeGreen} roughness={0.3} clearcoat={0.2} />
          </mesh>
        </group>

        {/* ===== MANOS CON DEDITOS ===== */}
        <HandWithFingers handRef={leftHandRef} position={[-1.0, 0.5, 0.6]} color={mikeGreen} side="left" />
        <HandWithFingers handRef={rightHandRef} position={[1.0, 0.5, 0.6]} color={mikeGreen} side="right" />

        {/* ===== PIERNAS ===== */}
        <group position={[-0.35, -1.35, 0]} ref={leftLegRef}>
          <mesh>
            <capsuleGeometry args={[0.1, 0.5, 8, 16]} />
            <meshPhysicalMaterial color={mikeGreen} roughness={0.3} clearcoat={0.2} />
          </mesh>
          {/* Pie con deditos */}
          <group position={[0, -0.38, 0.15]}>
            <mesh>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshPhysicalMaterial color={mikeGreenDark} roughness={0.35} clearcoat={0.3} />
            </mesh>
            {/* 3 deditos del pie */}
            <mesh position={[-0.07, -0.02, 0.12]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshStandardMaterial color={mikeGreenDark} />
            </mesh>
            <mesh position={[0, -0.02, 0.14]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshStandardMaterial color={mikeGreenDark} />
            </mesh>
            <mesh position={[0.07, -0.02, 0.12]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshStandardMaterial color={mikeGreenDark} />
            </mesh>
          </group>
        </group>

        <group position={[0.35, -1.35, 0]} ref={rightLegRef}>
          <mesh>
            <capsuleGeometry args={[0.1, 0.5, 8, 16]} />
            <meshPhysicalMaterial color={mikeGreen} roughness={0.3} clearcoat={0.2} />
          </mesh>
          <group position={[0, -0.38, 0.15]}>
            <mesh>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshPhysicalMaterial color={mikeGreenDark} roughness={0.35} clearcoat={0.3} />
            </mesh>
            <mesh position={[-0.07, -0.02, 0.12]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshStandardMaterial color={mikeGreenDark} />
            </mesh>
            <mesh position={[0, -0.02, 0.14]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshStandardMaterial color={mikeGreenDark} />
            </mesh>
            <mesh position={[0.07, -0.02, 0.12]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshStandardMaterial color={mikeGreenDark} />
            </mesh>
          </group>
        </group>

        {/* Luz puntual para iluminar a Mike desde el frente */}
        <pointLight position={[0, 0.5, 2]} color="#ffffff" intensity={1} distance={5} />
      </group>

      {/* ===== CORAZÓN QUE MIKE LANZA Y ATRAPA ===== */}
      <group ref={heartRef} position={[0, 0, 1]}>
        <Heart3D scale={1.5} color="#ff1a5e" emissiveIntensity={3} />
        <pointLight color="#ff3366" intensity={10} distance={6} />
      </group>

      {/* Partículas que explotan cuando lanza el corazón */}
      <HeartBurstParticles />
    </group>
  );
}
