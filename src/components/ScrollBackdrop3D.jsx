import React, { useLayoutEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

gsap.registerPlugin(ScrollTrigger);

// Ambient 3D objects choreographed along the full scroll journey
const FLOATING_ITEMS = [
  { type: 'capsule', pos: [-5.4, 2.2, -3.2], rot: [0.5, 0.3, 0.8], scale: 0.65, speed: 1.0 },
  { type: 'sphere', pos: [5.5, 2.6, -4.4], radius: 0.44, speed: 0.85 },
  { type: 'tablet', pos: [5.9, -0.5, -3.5], rot: [1.1, 0.4, 0.2], scale: 0.68, speed: 1.05 },
  { type: 'capsule', pos: [-5.9, -2.2, -3.8], rot: [-0.4, 0.6, -0.7], scale: 0.58, speed: 0.9 },
  { type: 'sphere', pos: [-3.4, -4.0, -4.8], radius: 0.34, speed: 1.15 },
  { type: 'tablet', pos: [4.5, -4.5, -4.0], rot: [0.8, -0.5, 0.3], scale: 0.62, speed: 0.88 },
  { type: 'sphere', pos: [0.9, 3.6, -5.2], radius: 0.3, speed: 1.25 },
  { type: 'capsule', pos: [6.0, -6.5, -3.6], rot: [0.3, -0.4, 1.1], scale: 0.6, speed: 0.95 },
  { type: 'tablet', pos: [-5.6, -7.0, -3.6], rot: [0.9, 0.2, -0.4], scale: 0.62, speed: 1.0 },
];

function ChoreographedBackdrop({ rigState }) {
  const worldRef = useRef();
  const ringRef = useRef();
  const { camera } = useThree();

  useFrame((state, delta) => {
    const s = rigState.current;
    const t = state.clock.elapsedTime;

    if (worldRef.current) {
      // Smoothly interpolate GSAP-scrubbed transforms + subtle pointer depth
      worldRef.current.position.y = THREE.MathUtils.lerp(
        worldRef.current.position.y,
        s.posY,
        Math.min(delta * 5, 1)
      );
      worldRef.current.rotation.y = THREE.MathUtils.lerp(
        worldRef.current.rotation.y,
        s.rotY + state.pointer.x * 0.12,
        Math.min(delta * 4, 1)
      );
      worldRef.current.rotation.x = THREE.MathUtils.lerp(
        worldRef.current.rotation.x,
        s.rotX - state.pointer.y * 0.08,
        Math.min(delta * 4, 1)
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.12 + s.ringSpin;
      const rScale = s.ringScale;
      ringRef.current.scale.lerp(
        new THREE.Vector3(rScale, rScale, rScale),
        Math.min(delta * 4, 1)
      );
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, s.camX, Math.min(delta * 3.5, 1));
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, s.camZ, Math.min(delta * 3.5, 1));
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.85} color="#effaf5" />
      <directionalLight position={[5, 8, 5]} intensity={1.15} color="#ffffff" />
      <directionalLight position={[-5, -3, 2]} intensity={0.65} color="#8fe0bc" />

      {/* Sweeping architectural emerald orbital ring behind content */}
      <group ref={ringRef} position={[0, -0.4, -4.6]} rotation={[Math.PI * 0.38, 0.25, 0]}>
        <mesh>
          <torusGeometry args={[4.4, 0.022, 16, 128]} />
          <meshStandardMaterial
            color="#1f9968"
            metalness={0.75}
            roughness={0.2}
            transparent
            opacity={0.22}
          />
        </mesh>
      </group>

      <group ref={worldRef}>
        {FLOATING_ITEMS.map((item, i) => (
          <Float key={i} speed={item.speed} floatIntensity={0.45} rotationIntensity={0.28}>
            {item.type === 'capsule' && (
              <group position={item.pos} rotation={item.rot} scale={item.scale}>
                <mesh position={[0, 0.2, 0]}>
                  <capsuleGeometry args={[0.2, 0.34, 10, 18]} />
                  <meshPhysicalMaterial
                    color="#1f9968"
                    roughness={0.22}
                    transparent
                    opacity={0.4}
                    clearcoat={0.85}
                  />
                </mesh>
                <mesh position={[0, -0.2, 0]}>
                  <capsuleGeometry args={[0.195, 0.34, 10, 18]} />
                  <meshPhysicalMaterial
                    color="#ffffff"
                    roughness={0.24}
                    transparent
                    opacity={0.58}
                    clearcoat={0.85}
                  />
                </mesh>
              </group>
            )}

            {item.type === 'tablet' && (
              <mesh position={item.pos} rotation={item.rot} scale={item.scale}>
                <cylinderGeometry args={[0.38, 0.38, 0.12, 24]} />
                <meshPhysicalMaterial
                  color="#eefaf4"
                  roughness={0.25}
                  transparent
                  opacity={0.54}
                  clearcoat={0.75}
                />
              </mesh>
            )}

            {item.type === 'sphere' && (
              <mesh position={item.pos}>
                <sphereGeometry args={[item.radius, 20, 20]} />
                <meshPhysicalMaterial
                  color="#5cc898"
                  roughness={0.14}
                  transparent
                  opacity={0.26}
                  clearcoat={0.9}
                />
              </mesh>
            )}
          </Float>
        ))}
      </group>
    </>
  );
}

export default function ScrollBackdrop3D() {
  const rigState = useRef({
    posY: 0,
    rotY: 0,
    rotX: 0,
    camX: 0,
    camZ: 7.4,
    ringSpin: 0,
    ringScale: 1,
  });

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Master GSAP ScrollTrigger timeline flying through 3D depth across sections
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.15,
        },
      });

      tl.to(rigState.current, {
        posY: 1.8,
        rotY: 0.48,
        rotX: 0.12,
        camX: 0.75,
        camZ: 6.8,
        ringSpin: Math.PI * 0.5,
        ringScale: 1.15,
        duration: 1,
        ease: 'power1.inOut',
      })
        .to(rigState.current, {
          posY: 3.6,
          rotY: -0.45,
          rotX: -0.1,
          camX: -0.8,
          camZ: 7.1,
          ringSpin: Math.PI,
          ringScale: 0.92,
          duration: 1,
          ease: 'power1.inOut',
        })
        .to(rigState.current, {
          posY: 5.4,
          rotY: 0.32,
          rotX: 0.08,
          camX: 0.55,
          camZ: 6.7,
          ringSpin: Math.PI * 1.5,
          ringScale: 1.18,
          duration: 1,
          ease: 'power1.inOut',
        })
        .to(rigState.current, {
          posY: 6.8,
          rotY: 0,
          rotX: 0,
          camX: 0,
          camZ: 7.5,
          ringSpin: Math.PI * 2,
          ringScale: 1.0,
          duration: 1,
          ease: 'power1.inOut',
        });
    });

    return () => ctx.revert();
  }, []);

  return (
    <WebGLErrorBoundary fallback={null}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-95 no-print"
      >
        <Canvas
          dpr={[1, 1.3]}
          camera={{ position: [0, 0, 7.4], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          style={{ width: '100%', height: '100%', background: 'transparent' }}
        >
          <ChoreographedBackdrop rigState={rigState} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
