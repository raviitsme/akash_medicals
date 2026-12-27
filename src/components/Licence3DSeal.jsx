import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

function SpinningSeal() {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * (hovered ? 2.6 : 0.85);
    const s = hovered ? 1.12 : 1;
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), Math.min(delta * 6, 1));
  });

  return (
    <Float speed={2} rotationIntensity={0.18} floatIntensity={0.22}>
      <group
        ref={ref}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Outer brushed emerald coin disc */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.05, 1.05, 0.18, 40]} />
          <meshPhysicalMaterial
            color="#0b7b51"
            metalness={0.62}
            roughness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        {/* Metallic rim ring */}
        <mesh>
          <torusGeometry args={[1.05, 0.08, 16, 48]} />
          <meshStandardMaterial color="#d9efe4" metalness={0.92} roughness={0.14} />
        </mesh>

        {/* Raised embossed plus cross (front & back) */}
        {[0.1, -0.1].map((z, idx) => (
          <group key={idx} position={[0, 0, z]}>
            <mesh>
              <boxGeometry args={[0.3, 1.02, 0.06]} />
              <meshStandardMaterial color="#f5fbf8" metalness={0.3} roughness={0.18} />
            </mesh>
            <mesh>
              <boxGeometry args={[1.02, 0.3, 0.06]} />
              <meshStandardMaterial color="#f5fbf8" metalness={0.3} roughness={0.18} />
            </mesh>
          </group>
        ))}
      </group>
    </Float>
  );
}

export default function Licence3DSeal() {
  return (
    <WebGLErrorBoundary fallback={null}>
      <div className="h-16 w-16 shrink-0 cursor-pointer sm:h-20 sm:w-20" title="Verified 3D Compliance Seal">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 3.3], fov: 40 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[4, 5, 4]} intensity={1.4} />
          <Environment resolution={64} frames={1}>
            <Lightformer form="rect" intensity={2} position={[0, 4, 3]} scale={[6, 3, 1]} color="#ffffff" />
          </Environment>
          <SpinningSeal />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
