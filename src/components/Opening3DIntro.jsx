import React, { useMemo, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { STORE_INFO } from '../data/storeData';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

function useRoundedCross(armLength = 1.05, armWidth = 0.48, depth = 0.28) {
  return useMemo(() => {
    const r = 0.12;
    const hw = armWidth / 2;
    const hl = armLength;
    const s = new THREE.Shape();
    s.moveTo(hw, hl - r);
    s.quadraticCurveTo(hw, hl, hw - r, hl);
    s.lineTo(-hw + r, hl);
    s.quadraticCurveTo(-hw, hl, -hw, hl - r);
    s.lineTo(-hw, hw);
    s.lineTo(-hl + r, hw);
    s.quadraticCurveTo(-hl, hw, -hl, hw - r);
    s.lineTo(-hl, -hw + r);
    s.quadraticCurveTo(-hl, -hw, -hl + r, -hw);
    s.lineTo(-hw, -hw);
    s.lineTo(-hw, -hl + r);
    s.quadraticCurveTo(-hw, -hl, -hw + r, -hl);
    s.lineTo(hw - r, -hl);
    s.quadraticCurveTo(hw, -hl, hw, -hl + r);
    s.lineTo(hw, -hw);
    s.lineTo(hl - r, -hw);
    s.quadraticCurveTo(hl, -hw, hl, -hw + r);
    s.lineTo(hl, hw - r);
    s.quadraticCurveTo(hl, hw, hl - r, hw);
    s.lineTo(hw, hw);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.07,
      bevelSegments: 6,
    });
    geo.center();
    geo.computeVertexNormals();
    return geo;
  }, [armLength, armWidth, depth]);
}

function IntroSculpture({ phase }) {
  const crossRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();
  const capsuleGroupRef = useRef();
  const geo = useRoundedCross();

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const isOpening = phase === 'exit';

    if (crossRef.current) {
      const targetScale = isOpening ? 2.4 : 1.0 + Math.sin(t * 2.4) * 0.03;
      crossRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        Math.min(delta * 4.5, 1)
      );
      crossRef.current.rotation.y += delta * (isOpening ? 4.2 : 1.5);
      crossRef.current.rotation.x = Math.sin(t * 1.4) * 0.16;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 1.1;
      const rs = isOpening ? 3.2 : 1;
      ringARef.current.scale.lerp(new THREE.Vector3(rs, rs, rs), Math.min(delta * 4, 1));
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.9;
      const rs = isOpening ? 3.6 : 1;
      ringBRef.current.scale.lerp(new THREE.Vector3(rs, rs, rs), Math.min(delta * 4, 1));
    }

    if (capsuleGroupRef.current) {
      capsuleGroupRef.current.rotation.y = -t * 0.85;
      const cs = isOpening ? 3.8 : 1;
      capsuleGroupRef.current.scale.lerp(new THREE.Vector3(cs, cs, cs), Math.min(delta * 4, 1));
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} color="#eefaf4" />
      <directionalLight position={[5, 6, 5]} intensity={1.7} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={1.1} color="#34d399" />

      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.4} position={[0, 5, 4]} scale={[9, 4, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={2.0} position={[-5, 2, 2]} scale={6} color="#b7f0d6" />
      </Environment>

      {/* Main glowing glass emerald cross */}
      <mesh ref={crossRef} geometry={geo} scale={0.01}>
        <meshPhysicalMaterial
          color="#0a8055"
          emissive="#075a3c"
          emissiveIntensity={0.28}
          roughness={0.12}
          metalness={0.08}
          transmission={0.55}
          thickness={1.2}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Sweeping rings */}
      <group ref={ringARef} rotation={[Math.PI * 0.36, 0.4, 0]}>
        <mesh>
          <torusGeometry args={[1.75, 0.025, 16, 96]} />
          <meshStandardMaterial color="#1fa570" metalness={0.78} roughness={0.18} />
        </mesh>
      </group>

      <group ref={ringBRef} rotation={[Math.PI * 0.58, -0.35, 0.25]}>
        <mesh>
          <torusGeometry args={[2.15, 0.015, 16, 96]} />
          <meshStandardMaterial color="#a6e0c7" metalness={0.85} roughness={0.16} />
        </mesh>
      </group>

      {/* Orbiting mini capsules */}
      <group ref={capsuleGroupRef}>
        {[0, 1, 2].map((i) => {
          const angle = (i / 3) * Math.PI * 2;
          return (
            <group
              key={i}
              position={[Math.cos(angle) * 2.05, Math.sin(angle) * 0.45, Math.sin(angle) * 2.05]}
              rotation={[0.4, angle, 0.8]}
              scale={0.42}
            >
              <mesh position={[0, 0.22, 0]}>
                <capsuleGeometry args={[0.21, 0.36, 12, 20]} />
                <meshPhysicalMaterial color="#0b7a51" roughness={0.12} clearcoat={1} />
              </mesh>
              <mesh position={[0, -0.22, 0]}>
                <capsuleGeometry args={[0.205, 0.36, 12, 20]} />
                <meshPhysicalMaterial color="#f6fbf9" roughness={0.15} clearcoat={0.95} />
              </mesh>
            </group>
          );
        })}
      </group>

      <Sparkles count={40} scale={5.5} size={2.2} speed={0.5} color="#149a67" opacity={0.65} />
    </>
  );
}

export default function Opening3DIntro({ onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' -> 'exit' -> 'done'

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('exit'), 1650);
    const t2 = setTimeout(() => {
      setPhase('done');
      if (onComplete) onComplete();
    }, 2350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setPhase('done');
    if (onComplete) onComplete();
  };

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="opening-3d"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'exit' ? 0 : 1, scale: phase === 'exit' ? 1.06 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#e6f6ee_55%,#ccecd9_100%)] no-print"
        >
          {/* Full-screen 3D Canvas */}
          <div className="absolute inset-0">
            <WebGLErrorBoundary fallback={null}>
              <Canvas camera={{ position: [0, 0, 5.8], fov: 40 }} dpr={[1, 1.75]}>
                <IntroSculpture phase={phase} />
              </Canvas>
            </WebGLErrorBoundary>
          </div>

          {/* Crisp centered branding overlay */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="pointer-events-none relative z-10 mt-64 text-center sm:mt-72"
          >
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-emeraldBrand-900 sm:text-4xl">
              {STORE_INFO.name}
            </h1>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-emeraldBrand-700">
              Betiahata · Gorakhpur
            </p>
            <div className="mx-auto mt-4 h-1 w-32 overflow-hidden rounded-full bg-emeraldBrand-200/70">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full rounded-full bg-gradient-to-r from-emeraldBrand-500 to-emeraldBrand-800"
              />
            </div>
          </motion.div>

          {/* Skip button for instant access */}
          <button
            type="button"
            onClick={handleSkip}
            className="glass-badge absolute bottom-6 right-6 z-20 rounded-full px-4 py-1.5 text-xs font-semibold text-emeraldBrand-900 transition hover:bg-white"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
