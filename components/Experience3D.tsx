'use client';

import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { EffectComposer, ChromaticAberration, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

const getCrisprPos = (scrollOffset: number) => {
  const ch5Start = 0.70; // Started earlier
  const ch6Start = 0.82; // Wider gap
  const ch7Start = 0.94; // Even wider gap
  const end = 1.0;
  
  if (scrollOffset < ch5Start) return new THREE.Vector3(-400, -115, -10);
  
  if (scrollOffset < ch6Start) {
    const t = (scrollOffset - ch5Start) / (ch6Start - ch5Start);
    const x = -400 + THREE.MathUtils.smoothstep(t, 0, 1) * 400; // From far left to center (0)
    return new THREE.Vector3(x, -115, -10);
  }
  
  if (scrollOffset < ch7Start) {
    const t = (scrollOffset - ch6Start) / (ch7Start - ch6Start);
    const smoothT = THREE.MathUtils.smoothstep(t, 0, 1);
    const x = smoothT * 180; 
    const y = -115 - smoothT * 60; // Diagonal descent (right + down)
    return new THREE.Vector3(x, y, -10);
  }

  // Final approach landing (shifted right for footer clarity + lower for diagonal effect)
  return new THREE.Vector3(180, -175, -10);
};

const CRISPRComplex = ({ scrollOffset }: { scrollOffset: number }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (!groupRef.current) return;
    
    // Appear exactly when Chapter 5 starts and stay visible
    if (scrollOffset > 0.70) {
      groupRef.current.position.copy(getCrisprPos(scrollOffset));
      groupRef.current.scale.setScalar(1);
      groupRef.current.rotation.set(0, 0, 0); 
    } else {
      groupRef.current.scale.setScalar(0);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[-5, 0, 0]}>
        <sphereGeometry args={[9, 64, 64]} />
        <MeshDistortMaterial color="#00ff88" speed={2} distort={0.7} emissive="#004422" emissiveIntensity={2.5} roughness={0.1} />
      </mesh>
      <mesh position={[5, 1, 0]}>
        <sphereGeometry args={[11, 64, 64]} />
        <MeshDistortMaterial color="#ffff00" speed={1.5} distort={0.6} emissive="#444400" emissiveIntensity={2.5} roughness={0.1} />
      </mesh>
    </group>
  );
};


const DNAHelix = ({ scrollOffset }: { scrollOffset: number }) => {
  const meshRef = useRef<THREE.Group>(null);
  const mutationPartRef = useRef<THREE.Group>(null);
  const height = 120;
  const segments = 120;
  const baseRadius = 14;
  const frequency = 1.2;

  const { mainPoints1, mainPoints2, mainRungs, mutPoints1 } = useMemo(() => {
    const mp1 = []; const mp2 = []; const mr = [];
    const mtp1 = [];
    const splitIndex = 110; 

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const angle = t * Math.PI * frequency * 2;
      const currentRadius = baseRadius + Math.sin(t * 12) * 2;
      const pos = (offset: number) => new THREE.Vector3(Math.cos(angle + offset) * currentRadius, -t * height, Math.sin(angle + offset) * currentRadius);
      const p1 = pos(0); const p2 = pos(Math.PI);

      if (i <= splitIndex) { 
        mp1.push(p1); mp2.push(p2); 
      } else { 
        // Only one "leg" continues beyond splitIndex
        mtp1.push(p1); 
      }
      
      if (i % 4 === 0 && i > 0 && i <= splitIndex) {
        const midpoint = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
        const direction = new THREE.Vector3().subVectors(p2, p1).normalize();
        const length = p1.distanceTo(p2);
        const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
        mr.push({ position: midpoint, quaternion, length });
      }
    }
    return { mainPoints1: mp1, mainPoints2: mp2, mainRungs: mr, mutPoints1: mtp1 };
  }, [segments, height, baseRadius, frequency]);

  const curve1 = useMemo(() => new THREE.CatmullRomCurve3(mainPoints1), [mainPoints1]);
  const curve2 = useMemo(() => new THREE.CatmullRomCurve3(mainPoints2), [mainPoints2]);
  const mCurve1 = useMemo(() => new THREE.CatmullRomCurve3(mutPoints1), [mutPoints1]);

  useFrame((state) => {
    if (!meshRef.current || !mutationPartRef.current) return;
    
    const crisprPos = getCrisprPos(scrollOffset);
    const ch6Trigger = 0.82;

    if (scrollOffset > ch6Trigger) {
      meshRef.current.visible = true;
      meshRef.current.position.x = -20; 
      
      mutationPartRef.current.visible = true;
      // Follow CRISPR position precisely
      mutationPartRef.current.position.copy(crisprPos);
      mutationPartRef.current.position.y += 115; // Cancel the absolute Y offset to stay relative
      mutationPartRef.current.rotation.y = 0; 
    } else {
      meshRef.current.visible = true;
      meshRef.current.position.x = 0;
      mutationPartRef.current.visible = true;
      meshRef.current.rotation.y = 0; // ROTATION TEST FIXED
      mutationPartRef.current.rotation.y = 0;
      mutationPartRef.current.position.set(0, 0, 0); 
    }
  });

  const backboneMaterial = <MeshDistortMaterial color="#00ffff" emissive="#ffffff" emissiveIntensity={1.2} speed={2} distort={0.1} radius={1} transparent opacity={0.9} />;
  const carrierMaterial = <MeshDistortMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2.5} speed={2} distort={0.2} radius={1} transparent opacity={1.0} />;

  return (
    <group position={[0, -3, 0]}>
      <group ref={meshRef}>
        <mesh><tubeGeometry args={[curve1, 400, 2.2, 64, false]} />{backboneMaterial}</mesh>
        <mesh><tubeGeometry args={[curve2, 400, 2.2, 64, false]} />{backboneMaterial}</mesh>
        {mainRungs.map((rung, i) => (
          <mesh key={i} position={rung.position} quaternion={rung.quaternion}>
            <cylinderGeometry args={[0.8, 0.8, rung.length, 12]} />
            <meshPhongMaterial color="#ff3e6d" emissive="#800020" emissiveIntensity={0.5} />
          </mesh>
        ))}
      </group>
      <group ref={mutationPartRef}>
        <mesh><tubeGeometry args={[mCurve1, 100, 2.5, 64, false]} />{carrierMaterial}</mesh>
      </group>
    </group>
  );
};

const SceneContent = ({ scrollOffset }: { scrollOffset: number }) => {
  useFrame((state) => {
    const clock = state.clock.elapsedTime;
    const targetY = -scrollOffset * 100;
    const baseRadius = 60;
    const drift = clock * 0.15;
    
    let camX = 0, camY = targetY + 20, camZ = baseRadius;
    let lookTarget = new THREE.Vector3(0, targetY, 0);

    if (scrollOffset < 0.2) {
      const t = scrollOffset / 0.2;
      camX = THREE.MathUtils.lerp(0, Math.sin(drift) * baseRadius, t);
      camY = targetY + THREE.MathUtils.lerp(60, 20, t);
      camZ = THREE.MathUtils.lerp(10, Math.cos(drift) * baseRadius, t);
    } else if (scrollOffset < 0.8) {
      const t = (scrollOffset - 0.2) / 0.6;
      const angle = -t * Math.PI * 2 + drift;
      camX = Math.sin(angle) * (baseRadius + Math.sin(t * Math.PI * 2) * 10);
      camZ = Math.cos(angle) * (baseRadius + Math.sin(t * Math.PI * 2) * 10);
      camY = targetY + 20 + Math.sin(t * Math.PI * 4) * 8;
    } else if (scrollOffset < 0.87) {
      camX = 40; camY = -115 + 15; camZ = 120;
      lookTarget = new THREE.Vector3(0, -115, 0);
    } else {
      const crisprPos = getCrisprPos(scrollOffset);
      camX = crisprPos.x + 40; 
      camY = crisprPos.y + 15; // Camera follows the diagonal descent
      camZ = 120;
      lookTarget = new THREE.Vector3(crisprPos.x, crisprPos.y, 0);
    }

    const lerpFactor = 0.05; 
    state.camera.position.lerp(new THREE.Vector3(camX, camY, camZ), lerpFactor);
    state.camera.lookAt(lookTarget);
  });

  return (
    <group>
      <DNAHelix scrollOffset={scrollOffset} />
      <CRISPRComplex scrollOffset={scrollOffset} />
    </group>
  );
};

const Experience3D: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const offset = -rect.top;
      const height = rect.height - window.innerHeight;
      
      // Calculate local scroll offset (0 to 1) for this container only
      const scrolled = Math.max(0, Math.min(1, offset / height));
      setScrollOffset(scrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <div ref={containerRef} className="relative w-full">

      {/* 3D Background - Sticky within the container */}
      <div className="sticky top-0 left-0 w-full h-screen -z-10 bg-black overflow-hidden">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 75 }}
          gl={{ antialias: true, alpha: true }}
        >
          <color attach="background" args={['#000000']} />
          <fog attach="fog" args={['#000000', 300, 1000]} />
          <ambientLight intensity={0.8} />
          <pointLight position={[20, 20, 20]} intensity={3} color="#00f2ff" />
          <pointLight position={[-20, -20, -10]} intensity={2} color="#ff3e6d" />
          
          <SceneContent scrollOffset={scrollOffset} />

          <EffectComposer multisampling={0}>
            <Bloom luminanceThreshold={0.4} mipmapBlur intensity={1.2} radius={0.5} />
            <ChromaticAberration offset={new THREE.Vector2(0.002, 0.002)} />
          </EffectComposer>
        </Canvas>
      </div>

      {/* HTML Content Overlay - Must be absolute centered/stretched to allow scrolling over sticky */}
      <div className="relative w-full -mt-[100vh]">
        {children}
      </div>
    </div>
  );
};

export default Experience3D;
