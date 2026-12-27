import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLErrorBoundary, Hero3DFallback } from './WebGLErrorBoundary';

// Creates a smooth rounded medical cross shape extruded in 3D with crisp bevels
function useCrossGeometry(armLength = 1.15, armWidth = 0.54, depth = 0.28) {
  return useMemo(() => {
    const r = 0.14;
    const hw = armWidth / 2;
    const hl = armLength;
    const shape = new THREE.Shape();

    shape.moveTo(hw, hl - r);
    shape.quadraticCurveTo(hw, hl, hw - r, hl);
    shape.lineTo(-hw + r, hl);
    shape.quadraticCurveTo(-hw, hl, -hw, hl - r);
    shape.lineTo(-hw, hw);
    shape.lineTo(-hl + r, hw);
    shape.quadraticCurveTo(-hl, hw, -hl, hw - r);
    shape.lineTo(-hl, -hw + r);
    shape.quadraticCurveTo(-hl, -hw, -hl + r, -hw);
    shape.lineTo(-hw, -hw);
    shape.lineTo(-hw, -hl + r);
    shape.quadraticCurveTo(-hw, -hl, -hw + r, -hl);
    shape.lineTo(hw - r, -hl);
    shape.quadraticCurveTo(hw, -hl, hw, -hl + r);
    shape.lineTo(hw, -hw);
    shape.lineTo(hl - r, -hw);
    shape.quadraticCurveTo(hl, -hw, hl, -hw + r);
    shape.lineTo(hl, hw - r);
    shape.quadraticCurveTo(hl, hw, hl - r, hw);
    shape.lineTo(hw, hw);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.08,
      bevelSegments: 8,
      curveSegments: 16,
    });
    geo.center();
    geo.computeVertexNormals();
    return geo;
  }, [armLength, armWidth, depth]);
}

function PulseRing({ trigger }) {
  const ref = useRef();
  const progress = useRef(1);

  useEffect(() => {
    if (trigger > 0) progress.current = 0;
  }, [trigger]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    if (progress.current < 1) {
      progress.current = Math.min(progress.current + delta * 1.45, 1);
      const p = progress.current;
      const scale = 0.6 + p * 2.8;
      ref.current.scale.set(scale, scale, 1);
      ref.current.material.opacity = (1 - p) * 0.65;
      ref.current.visible = true;
    } else {
      ref.current.visible = false;
    }
  });

  return (
    <mesh ref={ref} visible={false}>
      <ringGeometry args={[0.85, 0.96, 64]} />
      <meshBasicMaterial color="#1fa570" transparent opacity={0} side={THREE.DoubleSide} />
    </mesh>
  );
}

function GlassMedicalCross({ scale = 1, onPulse }) {
  const outerGeo = useCrossGeometry(1.12, 0.54, 0.28);
  const coreGeo = useCrossGeometry(0.86, 0.28, 0.14);
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const spinBoost = useRef(0);

  useEffect(() => {
    return () => {
      outerGeo.dispose();
      coreGeo.dispose();
    };
  }, [outerGeo, coreGeo]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = hovered ? scale * 1.07 : scale;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      Math.min(delta * 6, 1)
    );
    if (spinBoost.current > 0.01) {
      groupRef.current.rotation.y += delta * spinBoost.current;
      spinBoost.current = THREE.MathUtils.lerp(spinBoost.current, 0, Math.min(delta * 3.2, 1));
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    spinBoost.current = 7.5;
    if (onPulse) onPulse();
  };

  return (
    <group
      ref={groupRef}
      scale={scale}
      onClick={handleClick}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Frosted emerald glass outer cross */}
      <mesh geometry={outerGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={hovered ? '#0d9260' : '#0a7c52'}
          emissive="#043825"
          emissiveIntensity={hovered ? 0.3 : 0.18}
          roughness={0.13}
          metalness={0.06}
          transmission={0.62}
          thickness={1.4}
          ior={1.48}
          clearcoat={1}
          clearcoatRoughness={0.07}
          reflectivity={0.95}
          attenuationColor="#055739"
          attenuationDistance={2.2}
        />
      </mesh>

      {/* Luminous pearl-mint inner core */}
      <mesh geometry={coreGeo}>
        <meshPhysicalMaterial
          color="#b7f0d6"
          emissive="#1fa873"
          emissiveIntensity={hovered ? 0.85 : 0.55}
          roughness={0.22}
          metalness={0.15}
          clearcoat={0.8}
        />
      </mesh>

      {/* Center pearl medallion */}
      <mesh>
        <cylinderGeometry args={[0.23, 0.23, 0.51, 36]} />
        <meshPhysicalMaterial color="#f8fcfa" roughness={0.12} metalness={0.1} clearcoat={1} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.235, 0.022, 16, 48]} />
        <meshStandardMaterial color="#d2ebe0" metalness={0.88} roughness={0.18} />
      </mesh>
    </group>
  );
}

// Interactive two-tone pharmacy capsule (click to flip/spin!)
function Capsule3D({ position, rotation, scale = 1, colorA = '#0f8257', colorB = '#f6fbf9', speed = 1 }) {
  const ref = useRef();
  const boost = useRef(0);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.rotation.z = rotation[2] + Math.sin(t * 0.7) * 0.16;
    ref.current.rotation.y += delta * (0.35 + boost.current);
    if (boost.current > 0.01) {
      boost.current = THREE.MathUtils.lerp(boost.current, 0, Math.min(delta * 3, 1));
    }
  });

  return (
    <group
      ref={ref}
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        boost.current = 8;
      }}
    >
      <mesh position={[0, 0.22, 0]} castShadow>
        <capsuleGeometry args={[0.21, 0.38, 16, 28]} />
        <meshPhysicalMaterial color={colorA} roughness={0.1} metalness={0.04} clearcoat={1} />
      </mesh>
      <mesh position={[0, -0.22, 0]} castShadow>
        <capsuleGeometry args={[0.205, 0.38, 16, 28]} />
        <meshPhysicalMaterial color={colorB} roughness={0.14} metalness={0.02} clearcoat={0.95} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.212, 0.014, 12, 32]} />
        <meshStandardMaterial color="#cfe8dc" metalness={0.85} roughness={0.22} />
      </mesh>
    </group>
  );
}

// 3D Glass Medicine Vial with emerald serum & metallic cap
function MedicineVial3D({ position, rotation, scale = 1 }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.35;
  });

  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      {/* Clear glass bottle body */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.72, 28]} />
        <meshPhysicalMaterial
          color="#eefaf4"
          roughness={0.06}
          metalness={0.02}
          transmission={0.78}
          thickness={0.5}
          ior={1.5}
          clearcoat={1}
          transparent
          opacity={0.95}
        />
      </mesh>
      {/* Emerald serum inside */}
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.44, 24]} />
        <meshPhysicalMaterial color="#129463" roughness={0.14} clearcoat={0.9} />
      </mesh>
      {/* White label band */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.285, 0.285, 0.24, 28, 1, true, 0, Math.PI * 1.3]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      {/* Bottle neck */}
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.14, 0.24, 0.16, 24]} />
        <meshPhysicalMaterial color="#e8f7f0" roughness={0.08} transmission={0.7} thickness={0.3} />
      </mesh>
      {/* Brushed metallic silver-emerald cap */}
      <mesh position={[0, 0.58, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.18, 24]} />
        <meshStandardMaterial color="#0b7a51" metalness={0.72} roughness={0.22} />
      </mesh>
    </group>
  );
}

// 3D Blister Pack strip with metallic foil backing & translucent capsule domes
function BlisterPack3D({ position, rotation, scale = 1 }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Foil backing plate */}
      <mesh castShadow>
        <boxGeometry args={[0.92, 1.32, 0.04]} />
        <meshStandardMaterial color="#d8e7e0" metalness={0.82} roughness={0.26} />
      </mesh>
      {/* 2x3 raised tablet domes */}
      {[-0.22, 0.22].map((x) =>
        [-0.36, 0, 0.36].map((y) => (
          <group key={`${x}-${y}`} position={[x, y, 0.02]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.125, 0.125, 0.06, 20]} />
              <meshPhysicalMaterial color="#ffffff" roughness={0.22} clearcoat={0.7} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.14, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshPhysicalMaterial
                color="#e5f8ef"
                roughness={0.08}
                transmission={0.72}
                transparent
                opacity={0.7}
              />
            </mesh>
          </group>
        ))
      )}
    </group>
  );
}

function Tablet3D({ position, rotation, scale = 1, speed = 1 }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.rotation.x = rotation[0] + Math.sin(t * 0.6) * 0.18;
    ref.current.rotation.y = rotation[1] + t * 0.4;
  });

  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <cylinderGeometry args={[0.36, 0.36, 0.12, 36]} />
        <meshPhysicalMaterial color="#f7fbf9" roughness={0.24} clearcoat={0.65} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.055, 0]}>
        <torusGeometry args={[0.345, 0.022, 12, 36]} />
        <meshPhysicalMaterial color="#eef7f2" roughness={0.22} clearcoat={0.6} />
      </mesh>
      <mesh position={[0, 0.064, 0]}>
        <boxGeometry args={[0.6, 0.012, 0.022]} />
        <meshStandardMaterial color="#b9d9cb" roughness={0.5} />
      </mesh>
    </group>
  );
}

function GlassSphere({ position, radius, color = '#7cd2ab', opacity = 0.72 }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, 24, 24]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.08}
        transmission={0.65}
        thickness={0.55}
        ior={1.45}
        clearcoat={1}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

function SceneRig({ isMobile }) {
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const [pulseCount, setPulseCount] = useState(0);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.18;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.14;
  });

  const sceneScale = isMobile ? 0.76 : 0.96;

  return (
    <>
      <ambientLight intensity={0.68} color="#eefaf4" />
      <directionalLight
        position={[5, 7, 6]}
        intensity={1.6}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-6, 3, -4]} intensity={0.75} color="#9be2c0" />
      <pointLight position={[0, -3, 3]} intensity={0.6} color="#34c98e" distance={10} />

      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.4} position={[0, 6, 4]} rotation={[Math.PI / 3, 0, 0]} scale={[10, 4, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={1.8} position={[-5, 2, 2]} rotation={[0, Math.PI / 2, 0]} scale={6} color="#baf0d7" />
        <Lightformer form="circle" intensity={2.0} position={[6, -1, 3]} rotation={[0, -Math.PI / 2, 0]} scale={4} color="#e2f7ee" />
      </Environment>

      <group scale={sceneScale} position={[0, isMobile ? 0.1 : 0.05, 0]}>
        <Float speed={1.9} rotationIntensity={0.22} floatIntensity={0.42}>
          <GlassMedicalCross scale={1.06} onPulse={() => setPulseCount((c) => c + 1)} />
        </Float>

        <PulseRing trigger={pulseCount} />

        {/* Orbital Halo Rings */}
        <group ref={ring1Ref} rotation={[Math.PI * 0.41, 0.25, 0]}>
          <mesh>
            <torusGeometry args={[2.12, 0.018, 16, 120]} />
            <meshStandardMaterial color="#1f9968" metalness={0.72} roughness={0.2} transparent opacity={0.55} />
          </mesh>
        </group>

        <group ref={ring2Ref} rotation={[Math.PI * 0.56, -0.38, 0.4]}>
          <mesh>
            <torusGeometry args={[2.55, 0.012, 16, 120]} />
            <meshStandardMaterial color="#b9dcd0" metalness={0.82} roughness={0.18} transparent opacity={0.75} />
          </mesh>
        </group>

        {/* Orbiting Two-Tone Capsules */}
        <Float speed={2.2} floatIntensity={0.6} rotationIntensity={0.2}>
          <Capsule3D position={[-2.05, 0.98, 0.5]} rotation={[0.4, 0.3, 0.72]} scale={0.74} colorA="#0b7a51" colorB="#f8fcfa" speed={0.9} />
        </Float>

        <Float speed={1.8} floatIntensity={0.52} rotationIntensity={0.22}>
          <Capsule3D position={[2.15, -0.78, 0.55]} rotation={[-0.35, 0.8, -0.85]} scale={0.68} colorA="#1a9e6c" colorB="#e8f7f0" speed={1.1} />
        </Float>

        {/* 3D Medicine Vial */}
        <Float speed={1.6} floatIntensity={0.45} rotationIntensity={0.16}>
          <MedicineVial3D position={[-1.92, -1.05, 0.4]} rotation={[0.1, 0.4, 0.22]} scale={0.78} />
        </Float>

        {/* 3D Blister Pack */}
        <Float speed={1.7} floatIntensity={0.45} rotationIntensity={0.18}>
          <BlisterPack3D position={[1.95, 1.08, -0.35]} rotation={[0.2, -0.45, -0.25]} scale={0.72} />
        </Float>

        {/* Floating Scored Tablets */}
        <Float speed={2.1} floatIntensity={0.48} rotationIntensity={0.2}>
          <Tablet3D position={[0.1, -1.85, 0.6]} rotation={[0.85, 0.2, 0.3]} scale={0.64} speed={1.05} />
        </Float>

        {/* Glass Molecular Spheres */}
        <Float speed={2.4} floatIntensity={0.55}>
          <GlassSphere position={[-1.2, 1.85, -0.4]} radius={0.16} color="#58c796" />
        </Float>
        <Float speed={1.9} floatIntensity={0.45}>
          <GlassSphere position={[1.38, -1.62, 0.2]} radius={0.2} color="#8fe0bc" />
        </Float>
        <Float speed={2.6} floatIntensity={0.6}>
          <GlassSphere position={[2.5, 0.35, -0.7]} radius={0.13} color="#0f8257" opacity={0.65} />
        </Float>
        <Float speed={2.3} floatIntensity={0.4}>
          <GlassSphere position={[0.25, 2.1, -0.5]} radius={0.11} color="#169262" opacity={0.7} />
        </Float>

        <Sparkles count={32} scale={5.8} size={1.8} speed={0.35} color="#159a67" opacity={0.45} />
      </group>

      <ContactShadows
        position={[0, isMobile ? -2.0 : -2.3, 0]}
        opacity={0.28}
        scale={9}
        blur={2.6}
        far={5}
        color="#064f35"
      />

      {/* Interactive drag-to-orbit with page-scroll safety */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.9}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={Math.PI * 0.28}
        maxPolarAngle={Math.PI * 0.72}
      />
    </>
  );
}

export default function Hero3DScene() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <WebGLErrorBoundary fallback={<Hero3DFallback />}>
      <div className="h-full w-full cursor-grab active:cursor-grabbing" style={{ touchAction: 'pan-y' }}>
        <Canvas
          shadows
          dpr={[1, isMobile ? 1.5 : 2]}
          camera={{ position: [0, 0.2, isMobile ? 7.4 : 6.4], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ width: '100%', height: '100%', background: 'transparent' }}
        >
          <SceneRig isMobile={isMobile} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
