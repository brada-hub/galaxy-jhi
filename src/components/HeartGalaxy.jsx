import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center, Float, Billboard } from '@react-three/drei';
import * as THREE from 'three';

// Componente para renderizar pequeños corazones 3D flotando
function FloatingHeart3D({ position, scale, speed, color }) {
  const heartShape = useMemo(() => {
    const x = 0, y = 0;
    const shape = new THREE.Shape();
    shape.moveTo( x + 5, y + 5 );
    shape.bezierCurveTo( x + 5, y + 5, x + 4, y, x, y );
    shape.bezierCurveTo( x - 6, y, x - 6, y + 7, x - 6, y + 7 );
    shape.bezierCurveTo( x - 6, y + 11, x - 3, y + 15.4, x + 5, y + 19 );
    shape.bezierCurveTo( x + 12, y + 15.4, x + 16, y + 11, x + 16, y + 7 );
    shape.bezierCurveTo( x + 16, y + 7, x + 16, y, x + 10, y );
    shape.bezierCurveTo( x + 7, y, x + 5, y + 5, x + 5, y + 5 );
    return shape;
  }, []);

  const extrudeSettings = { depth: 2, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 1, bevelThickness: 1 };

  return (
    <Float speed={speed} rotationIntensity={1.5} floatIntensity={2}>
      <Center position={position}>
        <mesh scale={scale * 0.04} rotation={[Math.PI, 0, 0]}>
          <extrudeGeometry args={[heartShape, extrudeSettings]} />
          <meshPhysicalMaterial 
            color="#ffffff" 
            emissive={color} 
            emissiveIntensity={1.5} 
            metalness={0.1} 
            roughness={0.1} 
          />
        </mesh>
      </Center>
    </Float>
  );
}

export default function HeartGalaxy({ onClick }) {
  const groupRef = useRef();
  const pointsRef = useRef();

  const particlesCount = 3000; // Aumentado para más densidad
  
  const { positions, colors, pointTexture } = useMemo(() => {
    const pos = new Float32Array(particlesCount * 3);
    const cols = new Float32Array(particlesCount * 3);
    
    const colorA = new THREE.Color('#ff0a54'); // Rosa intenso
    const colorB = new THREE.Color('#ff7096'); // Rosa suave
    const colorC = new THREE.Color('#ffffff'); // Blanco estelar
    const colorD = new THREE.Color('#9d4edd'); // Púrpura profundo

    for (let i = 0; i < particlesCount; i++) {
      const t = Math.random() * Math.PI * 2;
      
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const z = (Math.random() - 0.5) * 6; // Mayor volumen en Z
      
      const scale = 0.15;
      
      // Esparcimiento tipo galaxia (más denso en el centro, más disperso en los bordes)
      const r = Math.random();
      const spread = r * r * 1.5; 
      
      const noiseX = (Math.random() - 0.5) * spread;
      const noiseY = (Math.random() - 0.5) * spread;
      
      pos[i * 3] = (x * scale) + noiseX;
      pos[i * 3 + 1] = (y * scale) + noiseY;
      pos[i * 3 + 2] = z * scale;

      // Asignar colores variados para darle un aspecto "premium" y realista de nebulosa
      const colorRandom = Math.random();
      let selectedColor;
      if (colorRandom < 0.1) selectedColor = colorC;
      else if (colorRandom < 0.4) selectedColor = colorB;
      else if (colorRandom < 0.7) selectedColor = colorD;
      else selectedColor = colorA;

      cols[i * 3] = selectedColor.r;
      cols[i * 3 + 1] = selectedColor.g;
      cols[i * 3 + 2] = selectedColor.b;
    }

    // Crear textura circular para que las partículas no sean cuadradas
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.arc(32, 32, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    const texture = new THREE.CanvasTexture(canvas);

    return { positions: pos, colors: cols, pointTexture: texture };
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Rotación suave de toda la galaxia
      groupRef.current.rotation.y += delta * 0.05;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.05; // Leve balanceo
    }
  });

  const fontUrl = "https://unpkg.com/three@0.77.0/examples/fonts/helvetiker_regular.typeface.json";

  // Lista de frases sin tildes ni caracteres especiales para que la fuente 3D los reconozca perfectamente
  const compliments = [
    "bese tu frente, acomode tu cabello,\nme quede mirandote a los ojos y ahi fue cuando\nme di cuenta que es donde siempre quiero estar",
    "aun incluso si me borraran la memoria\nreconoceria esos ojos tan bellos",
    "me gusta decir que soy feliz con poco,\npero soy feliz contigo y tu eres bastante",
    "mi plan favorito siempre sera\nestar contigo",
    "tu tan perfecta y yo\ntan enamorado de ti",
    "podre estar haciendo mil cosas,\npero nunca dejo de pensar en ti",
    "me encanta lo que veo en ti y amo\nlo que siento cuando estoy contigo",
    "que bonito se volvio mi mundo\ndesde que llegaste tu",
    "que lindo detalle me dio la vida\nal hacerme coincidir contigo",
    "si no es el tuyo,\nno quiero el amor de nadie mas",
    "amo verte sonreir, debe ser una\nde las maravillas de este mundo",
    "eres y seguiras siendo lo que en\nmis suenos le pedia a la vida",
    "me haces sentir que todo es posible\ncuando estoy a tu lado",
    "tu voz es mi sonido favorito\nen todo el universo",
    "cada momento contigo se siente\ncomo una pequeña eternidad feliz",
    "no se como lo haces, pero siempre\nlogras sacarme una sonrisa",
    "eres mi casualidad mas bonita\ny mi persona favorita",
    "ojala pudieras verte a traves de mis ojos\npara que entiendas lo perfecta que eres",
    "tienes un no se que, que me tiene\ncompletamente fascinado",
    "abrazarte se ha convertido\nen mi lugar seguro",
    "eres el principal motivo por el que\nmi corazon late mas rapido",
    "gracias por existir y por dejarme\nser parte de tu pequeno mundo",
    "me encantan hasta esos pequenos detalles\nque tu crees que son defectos",
    "siempre busco cualquier excusa\npara poder hablar contigo",
    "tu sonrisa tiene el superpoder\nde arreglar cualquier mal dia",
    "me haces sentir cosas que\nnunca habia sentido por nadie",
    "eres la protagonista de mis\nmejores pensamientos",
    "contigo el tiempo se pasa volando,\npero cada segundo vale la pena",
    "no me cansaria de mirarte\nni aunque pasara toda una vida"
  ];

  // Distribuir las palabras de forma aleatoria alrededor de la galaxia
  const floatingWords = useMemo(() => {
    return compliments.map((text) => {
      // Aumentamos el radio para que las frases tengan más espacio y no choquen tanto entre sí
      const radius = 6 + Math.random() * 9;  
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      return {
        text,
        position: [x, y, z],
        scale: 0.15 + Math.random() * 0.1, // Un poco más grandes para que se lean mejor
        speed: 0.5 + Math.random() * 1.0,  // Un poco más lentas
        rotationIntensity: 0.3 + Math.random() * 0.5,
        floatIntensity: 0.5 + Math.random() * 1,
      };
    });
  }, []);

  // Generamos pequeños corazones decorativos 3D extra
  const smallHearts = useMemo(() => {
    return Array.from({ length: 40 }).map(() => {
      const radius = 9 + Math.random() * 12; // Un poco más dispersos que las letras
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      const colors = ['#ff0a54', '#ff7096', '#e0b0ff', '#ffffff'];
      
      return {
        position: [x, y, z],
        scale: 0.3 + Math.random() * 0.7,
        speed: 0.5 + Math.random() * 1.5,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    });
  }, []);
  return (
    <group 
      ref={groupRef} 
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}
    >
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          map={pointTexture}
          alphaTest={0.01}
          vertexColors={true}
          transparent
          opacity={0.9}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Núcleo de la nebulosa con brillo */}
      <mesh position={[0, 0.5, 0]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial color="#ff0a54" transparent opacity={0.1} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      
      {/* Halo secundario para más profundidad */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial color="#9d4edd" transparent opacity={0.05} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Textos de Cristal Iluminado (Nube de palabras) */}
      {floatingWords.map((word, index) => (
        <Float 
          key={index} 
          speed={word.speed} 
          rotationIntensity={0} // Quitamos la rotación aleatoria para que Billboard haga su magia
          floatIntensity={word.floatIntensity}
        >
          <Billboard position={word.position}>
            <Center>
              <Text3D
              font={fontUrl}
              size={word.scale}
              height={word.scale * 0.1} 
              curveSegments={8}
              bevelEnabled={false} 
            >
              {word.text}
              <meshPhysicalMaterial 
                color="#ffffff" 
                emissive="#e0b0ff" // Un suave lavanda/lila luminoso que combina perfecto con el rosa y el púrpura
                emissiveIntensity={1.5} 
                transmission={0.1}
                roughness={0.1}
                metalness={0.5}
              />
            </Text3D>
          </Center>
        </Billboard>
      </Float>
      ))}

      {/* Corazones 3D flotando por la galaxia */}
      {smallHearts.map((heart, index) => (
        <FloatingHeart3D
          key={`heart-${index}`}
          position={heart.position}
          scale={heart.scale}
          speed={heart.speed}
          color={heart.color}
        />
      ))}
    </group>
  );
}
