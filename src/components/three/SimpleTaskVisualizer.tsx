'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, Box } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { useTasks } from '@/context/Context';

function AnimatedBar({  position,  height,  color,  count  }: { 
  position: [number, number, number]; 
  height: number; 
  color: string;
  count: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = height / 2 + Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.2}>
        <Box ref={meshRef} args={[1, height, 1]} castShadow receiveShadow>
          <meshStandardMaterial 
            color={color}
            metalness={0.4}
            roughness={0.3}
            emissive={color}
            emissiveIntensity={0.3}
          />
        </Box>
        {Array.from({ length: Math.min(count, 5) }).map((_, i) => (
          <Sphere 
            key={i} 
            args={[0.15]} 
            position={[0, height + 0.5 + i * 0.4, 0]}
          >
            <meshStandardMaterial 
              color={color}
              emissive={color}
              emissiveIntensity={0.5}
            />
          </Sphere>
        ))}
      </Float>
    </group>
  );
}

function Scene() {
  const { tasks } = useTasks();

  const todoTasks = tasks.filter((t) => t.status === 'todo').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'inProgress').length;
  const doneTasks = tasks.filter((t) => t.status === 'done').length;

  const todoHeight = Math.max(todoTasks * 0.4, 0.3);
  const inProgressHeight = Math.max(inProgressTasks * 0.4, 0.3);
  const doneHeight = Math.max(doneTasks * 0.4, 0.3);

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1.2}
        castShadow
      />
      <pointLight position={[-10, 0, -5]} intensity={0.8} color="#a855f7" />
      <pointLight position={[10, 0, 5]} intensity={0.8} color="#ec4899" />
      <spotLight 
        position={[0, 10, 0]} 
        intensity={0.5}
        angle={0.6}
        penumbra={1}
        castShadow
      />

      <AnimatedBar 
        position={[-2.5, 0, 0]} 
        height={todoHeight} 
        color="#f97316"
        count={todoTasks}
      />
      <AnimatedBar 
        position={[0, 0, 0]} 
        height={inProgressHeight} 
        color="#eab308"
        count={inProgressTasks}
      />
      <AnimatedBar 
        position={[2.5, 0, 0]} 
        height={doneHeight} 
        color="#22c55e"
        count={doneTasks}
      />
      <Box args={[10, 0.2, 4]} position={[0, -0.2, 0]} receiveShadow>
        <meshStandardMaterial 
          color="#1f2937" 
          metalness={0.9}
          roughness={0.1}
        />
      </Box>

      <Float speed={1} rotationIntensity={1}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3, 0]}>
          <torusGeometry args={[3, 0.05, 16, 100]} />
          <meshStandardMaterial 
            color="#8b5cf6" 
            emissive="#8b5cf6"
            emissiveIntensity={0.5}
            transparent
            opacity={0.6}
          />
        </mesh>
      </Float>

      <OrbitControls 
        enableZoom={true}
        enablePan={false}
        minDistance={6}
        maxDistance={15}
        autoRotate
        autoRotateSpeed={1}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
}

export function SimpleTaskVisualizer() {
  const { tasks } = useTasks();
  
  const todoTasks = tasks.filter((t) => t.status === 'todo').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'inProgress').length;
  const doneTasks = tasks.filter((t) => t.status === 'done').length;

  return (
    <div className="relative w-full h-[400px] bg-gradient-to-br from-gray-900 via-blue-900/20 to-pink-900/20 rounded-2xl overflow-hidden shadow-2xl border border-gray-700/50">
      <Canvas
        shadows
        camera={{ position: [8, 4, 8], fov: 50 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#0f172a']} />
        <fog attach="fog" args={['#0f172a', 8, 25]} />
        <Scene />
      </Canvas>
      
      <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10">
        <p className="font-semibold text-white mb-2 flex items-center gap-2">
          <span className="text-lg">📊</span>
          3D Task Progress Visualization
        </p>
        <div className="flex gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-gray-300">To Do: {todoTasks}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-yellow-500" />
            <span className="text-gray-300">Progress: {inProgressTasks}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-gray-300">Done: {doneTasks}</span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">🖱️ Drag to rotate • Scroll to zoom</p>
      </div>
    </div>
  );
}