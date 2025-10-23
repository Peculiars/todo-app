'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Text3D, Center } from '@react-three/drei';
import { Suspense } from 'react';
import { useTasks } from '@/context/Context';

function ProgressBars() {
  const { tasks } = useTasks();
  const todoTasks = tasks.filter((t) => t.status === 'todo').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'inProgress').length;
  const doneTasks = tasks.filter((t) => t.status === 'done').length;
  const totalTasks = tasks.length;
  const todoHeight = Math.max(todoTasks * 0.5, 0.2);
  const inProgressHeight = Math.max(inProgressTasks * 0.5, 0.2);
  const doneHeight = Math.max(doneTasks * 0.5, 0.2);

  return (
    <group>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh position={[-2, todoHeight / 2, 0]} castShadow>
          <boxGeometry args={[1, todoHeight, 1]} />
          <meshStandardMaterial 
            color="#f97316" 
            metalness={0.3}
            roughness={0.4}
            emissive="#f97316"
            emissiveIntensity={0.2}
          />
        </mesh>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          position={[-2.3, todoHeight + 0.5, 0]}
          size={0.3}
          height={0.1}
        >
          {todoTasks}
          <meshStandardMaterial color="#f97316" />
        </Text3D>
      </Float>
      <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh position={[0, inProgressHeight / 2, 0]} castShadow>
          <boxGeometry args={[1, inProgressHeight, 1]} />
          <meshStandardMaterial 
            color="#eab308" 
            metalness={0.3}
            roughness={0.4}
            emissive="#eab308"
            emissiveIntensity={0.2}
          />
        </mesh>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          position={[-0.3, inProgressHeight + 0.5, 0]}
          size={0.3}
          height={0.1}
        >
          {inProgressTasks}
          <meshStandardMaterial color="#eab308" />
        </Text3D>
      </Float>
      <Float speed={3} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh position={[2, doneHeight / 2, 0]} castShadow>
          <boxGeometry args={[1, doneHeight, 1]} />
          <meshStandardMaterial 
            color="#22c55e" 
            metalness={0.3}
            roughness={0.4}
            emissive="#22c55e"
            emissiveIntensity={0.2}
          />
        </mesh>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          position={[1.7, doneHeight + 0.5, 0]}
          size={0.3}
          height={0.1}
        >
          {doneTasks}
          <meshStandardMaterial color="#22c55e" />
        </Text3D>
      </Float>
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[8, 0.2, 3]} />
        <meshStandardMaterial 
          color="#1f2937" 
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <Center position={[-2, -0.8, 0]}>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.2}
          height={0.05}
        >
          To Do
          <meshStandardMaterial color="#9ca3af" />
        </Text3D>
      </Center>

      <Center position={[0, -0.8, 0]}>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.2}
          height={0.05}
        >
          Progress
          <meshStandardMaterial color="#9ca3af" />
        </Text3D>
      </Center>

      <Center position={[2, -0.8, 0]}>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.2}
          height={0.05}
        >
          Done
          <meshStandardMaterial color="#9ca3af" />
        </Text3D>
      </Center>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#a855f7" />
      <pointLight position={[10, 10, 5]} intensity={0.5} color="#ec4899" />

      <Suspense fallback={null}>
        <ProgressBars />
      </Suspense>
      <OrbitControls 
        enableZoom={true}
        enablePan={true}
        minDistance={5}
        maxDistance={15}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

export function TaskProgressVisualizer() {
  return (
    <div className="w-full h-[400px] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
      <Canvas
        shadows
        camera={{ position: [8, 5, 8], fov: 50 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#0f172a']} />
        <fog attach="fog" args={['#0f172a', 5, 20]} />
        <Scene />
      </Canvas>
      <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg text-white text-sm">
        <p className="font-semibold mb-1">🎨 3D Task Progress</p>
        <p className="text-xs text-gray-300">Interactive visualization • Drag to rotate</p>
      </div>
    </div>
  );
}