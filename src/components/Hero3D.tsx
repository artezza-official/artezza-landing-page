"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";

export default function Hero3D() {
  return (
    <div className="relative h-screen w-screen">
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-white text-[6rem] font-black">ARTEZZA</h1>
      </motion.div>
      <Canvas className="absolute inset-0 z-0" camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 5]} intensity={1} />
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <mesh>
            <icosahedronGeometry args={[1.5, 0]} />
            <meshStandardMaterial color="#fff" wireframe />
          </mesh>
        </Float>
        <OrbitControls autoRotate enableZoom={false} />
      </Canvas>
    </div>
  );
}
