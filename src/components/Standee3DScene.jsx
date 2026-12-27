import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, OrbitControls } from '@react-three/drei';
import QRCode from 'qrcode';
import * as THREE from 'three';
import { STORE_INFO } from '../data/storeData';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

// Builds a crisp high-res CanvasTexture for the 3D A5 acrylic standee face
function useStandeeTexture(url) {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    let active = true;
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    const draw = async () => {
      // Background gradient
      const bg = ctx.createLinearGradient(0, 0, 0, 1080);
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(1, '#eefaf4');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 768, 1080);

      // Emerald top accent header
      const headerGrad = ctx.createLinearGradient(0, 0, 768, 220);
      headerGrad.addColorStop(0, '#05402c');
      headerGrad.addColorStop(1, '#0e8558');
      ctx.fillStyle = headerGrad;
      ctx.fillRect(0, 0, 768, 230);

      // Small medical cross icon in header
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.roundRect(352, 34, 64, 64, 14);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(376, 46, 16, 40);
      ctx.fillRect(364, 58, 40, 16);

      // Store name
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 54px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(STORE_INFO.name, 384, 158);

      // Subtitle
      ctx.fillStyle = 'rgba(222, 247, 234, 0.95)';
      ctx.font = '500 24px system-ui, -apple-system, sans-serif';
      ctx.fillText('Betiahata, Shastri Chowk Road, Gorakhpur', 384, 200);

      // Badge label
      ctx.fillStyle = '#e0f5ea';
      ctx.beginPath();
      ctx.roundRect(194, 274, 380, 48, 24);
      ctx.fill();
      ctx.fillStyle = '#06573a';
      ctx.font = '700 21px system-ui, -apple-system, sans-serif';
      ctx.fillText('SCAN AT THE COUNTER', 384, 306);

      // QR outer card frame
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(6, 79, 53, 0.14)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      ctx.beginPath();
      ctx.roundRect(164, 356, 440, 440, 28);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#b4e3cb';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Generate real scannable QR code onto offscreen canvas
      try {
        const qrCanvas = document.createElement('canvas');
        await QRCode.toCanvas(qrCanvas, url, {
          width: 368,
          margin: 1,
          color: {
            dark: '#05402c',
            light: '#ffffff',
          },
        });
        ctx.drawImage(qrCanvas, 200, 392, 368, 368);
      } catch {
        // Ignore QR fallback error
      }

      // Description text
      ctx.fillStyle = '#1e293b';
      ctx.font = '700 28px system-ui, -apple-system, sans-serif';
      ctx.fillText('View Licence, Pharmacist', 384, 862);
      ctx.fillText('& Weekly Medicine Stock', 384, 900);

      // Divider
      ctx.strokeStyle = '#cde8da';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(120, 940);
      ctx.lineTo(648, 940);
      ctx.stroke();

      // Footer phone & URL
      ctx.fillStyle = '#086342';
      ctx.font = '700 26px system-ui, -apple-system, sans-serif';
      ctx.fillText(STORE_INFO.phoneDisplay, 384, 988);

      const cleanUrl = url.replace(/^https?:\/\//, '');
      ctx.fillStyle = '#64748b';
      ctx.font = '500 20px system-ui, -apple-system, sans-serif';
      ctx.fillText(cleanUrl.slice(0, 38), 384, 1028);

      if (!active) return;
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      setTexture(tex);
    };

    draw();
    return () => {
      active = false;
    };
  }, [url]);

  return texture;
}

function AcrylicStandee({ url }) {
  const groupRef = useRef();
  const texture = useStandeeTexture(url);

  useEffect(() => {
    return () => {
      if (texture) texture.dispose();
    };
  }, [texture]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const targetY = state.pointer.x * 0.48 + Math.sin(t * 0.5) * 0.22;
    const targetX = -state.pointer.y * 0.16;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      Math.min(delta * 3.5, 1)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      Math.min(delta * 3.5, 1)
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.08, 0]}>
      <Float speed={1.4} rotationIntensity={0.05} floatIntensity={0.18}>
        {/* Sleek emerald acrylic plinth base */}
        <mesh position={[0, -1.42, 0.08]} castShadow receiveShadow>
          <boxGeometry args={[2.55, 0.18, 0.92]} />
          <meshPhysicalMaterial
            color="#075d3e"
            roughness={0.16}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>

        {/* Subtle metallic top lip on base */}
        <mesh position={[0, -1.32, 0.08]}>
          <boxGeometry args={[2.32, 0.03, 0.26]} />
          <meshStandardMaterial color="#cfe8dc" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Angled A5 Acrylic Clear Frame */}
        <group rotation={[-0.1, 0, 0]} position={[0, 0.05, 0]}>
          {/* Clear outer acrylic slab */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.22, 3.04, 0.1]} />
            <meshPhysicalMaterial
              color="#eaf8f1"
              roughness={0.08}
              metalness={0.02}
              transmission={0.72}
              thickness={0.35}
              ior={1.49}
              clearcoat={1}
              transparent
              opacity={0.95}
            />
          </mesh>

          {/* Back emerald plate */}
          <mesh position={[0, 0, -0.045]}>
            <boxGeometry args={[2.08, 2.9, 0.025]} />
            <meshStandardMaterial color="#075c3d" roughness={0.3} metalness={0.2} />
          </mesh>

          {/* Front Printed Standee Face with Live QR Code */}
          <mesh position={[0, 0, 0.055]}>
            <planeGeometry args={[2.02, 2.84]} />
            {texture ? (
              <meshStandardMaterial map={texture} roughness={0.28} metalness={0.02} />
            ) : (
              <meshStandardMaterial color="#eefaf4" roughness={0.3} />
            )}
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export default function Standee3DScene({ url }) {
  return (
    <WebGLErrorBoundary fallback={null}>
      <div className="h-full w-full cursor-grab active:cursor-grabbing" style={{ touchAction: 'pan-y' }}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.15, 5.2], fov: 36 }}
          gl={{ antialias: true, alpha: true }}
          style={{ width: '100%', height: '100%', background: 'transparent' }}
        >
          <ambientLight intensity={0.75} color="#f3fbf7" />
          <directionalLight position={[4, 6, 6]} intensity={1.35} castShadow />
          <directionalLight position={[-4, 2, 3]} intensity={0.55} color="#a4e6c7" />
          <Environment resolution={128} frames={1}>
            <Lightformer form="rect" intensity={2} position={[0, 5, 4]} scale={[8, 3, 1]} color="#ffffff" />
            <Lightformer form="circle" intensity={1.5} position={[-4, 1, 2]} scale={4} color="#c3f1db" />
          </Environment>
          <AcrylicStandee url={url} />
          <ContactShadows position={[0, -1.58, 0]} opacity={0.3} scale={6} blur={2.4} far={4} color="#064f35" />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            minAzimuthAngle={-Math.PI * 0.45}
            maxAzimuthAngle={Math.PI * 0.45}
            minPolarAngle={Math.PI * 0.35}
            maxPolarAngle={Math.PI * 0.65}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
