'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

const Scene3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene Setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    // Objects
    const geometry = new THREE.IcosahedronGeometry(2, 0); // Geometric "crystalline" look
    const material = new THREE.MeshPhongMaterial({
      color: 0x00f2ff,
      wireframe: true,
      emissive: 0x004444,
      shininess: 100,
    });
    
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    (meshRef as any).current = mesh;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00f2ff, 2);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // GSAP Entrance Animation
    gsap.from(mesh.scale, {
      x: 0,
      y: 0,
      z: 0,
      duration: 2,
      ease: 'elastic.out(1, 0.3)',
    });

    gsap.to(mesh.rotation, {
      y: Math.PI * 2,
      x: Math.PI,
      duration: 20,
      repeat: -1,
      ease: 'none',
    });

    // Interaction
    const handleMouseMove = (event: MouseEvent) => {
      const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      const mouseY = -(event.clientY / window.innerHeight) * 2 + 1;

      gsap.to(mesh.rotation, {
        y: mesh.rotation.y + mouseX * 0.5,
        x: mesh.rotation.x - mouseY * 0.5,
        duration: 0.5,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed top-0 left-0 w-full h-full -z-10 bg-slate-950"
      style={{ 
        background: 'radial-gradient(circle at center, #0f172a 0%, #020617 100%)' 
      }}
    />
  );
};

export default Scene3D;
