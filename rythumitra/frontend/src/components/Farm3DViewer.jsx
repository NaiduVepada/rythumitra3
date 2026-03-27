import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const CropBlock = ({ position, color, height, label }) => {
  const mesh = useRef();
  
  return (
    <group position={position}>
      <mesh ref={mesh}>
        <boxGeometry args={[1, height, 1]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Label or icon could be added here */}
    </group>
  );
};

const FarmGround = () => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial color="#2d5a27" />
    </mesh>
  );
};

const FarmScene = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
      
      <FarmGround />
      
      {/* Sample Crop Blocks with varying heights (elevations) */}
      <CropBlock position={[-2, 0.5, -2]} color="#1a7a3c" height={1} label="Wheat" />
      <CropBlock position={[0, 0.75, -2]} color="#22c55e" height={1.5} label="Corn" />
      <CropBlock position={[2, 0.4, -2]} color="#4ade80" height={0.8} label="Paddy" />
      
      <CropBlock position={[-2, 0.6, 0]} color="#155a2f" height={1.2} label="Cotton" />
      <CropBlock position={[0, 0.3, 0]} color="#059669" height={0.6} label="Chillies" />
      <CropBlock position={[2, 0.9, 0]} color="#10b981" height={1.8} label="Sugar Cane" />
      
      <CropBlock position={[-2, 0.25, 2]} color="#34d399" height={0.5} label="Vegetables" />
      <CropBlock position={[0, 0.8, 2]} color="#047857" height={1.6} label="Orchard" />
      <CropBlock position={[2, 0.55, 2]} color="#065f46" height={1.1} label="Pulses" />

      <gridHelper args={[10, 10, 0x000000, 0x000000]} position={[0, 0.01, 0]} />
      <OrbitControls makeDefault />
    </>
  );
};

const Farm3DViewer = () => {
  return (
    <div style={{ width: '100%', height: '400px', background: 'var(--glass-bg)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
      <Suspense fallback={
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)' }}>
          Loading 3D Farm Model...
        </div>
      }>
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[8, 8, 8]} fov={50} />
          <FarmScene />
          <Environment preset="park" />
        </Canvas>
      </Suspense>
      
      <div style={{
        position: 'absolute',
        bottom: '15px',
        left: '15px',
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(5px)',
        padding: '10px',
        borderRadius: '8px',
        color: 'var(--text-primary)',
        fontSize: '0.75rem',
        pointerEvents: 'none',
        border: '1px solid var(--glass-border)'
      }}>
        <strong>3D Elevation Model</strong><br />
        Interact to rotate & zoom
      </div>
    </div>
  );
};

export default Farm3DViewer;
