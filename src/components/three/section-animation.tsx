
"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SectionAnimation = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 15;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    
    const spotLight = new THREE.SpotLight(0x9370DB, 50, 50, Math.PI / 4, 0.5, 2);
    spotLight.position.set(0, 15, 20);
    scene.add(spotLight);

    const pointLight = new THREE.PointLight(0x87CEEB, 30, 100);
    pointLight.position.set(-15, -10, 10);
    scene.add(pointLight);


    // Objects
    const group = new THREE.Group();
    scene.add(group);

    const particles: { mesh: THREE.Mesh; speed: number; rotationSpeed: THREE.Vector3 }[] = [];
    const geometries = [
        new THREE.IcosahedronGeometry(0.3, 1),
        new THREE.BoxGeometry(0.4, 0.4, 0.4),
        new THREE.TorusKnotGeometry(0.25, 0.08, 100, 16),
        new THREE.TorusGeometry(0.2, 0.08, 16, 100),
        new THREE.SphereGeometry(0.25, 32, 32),
    ];
    
    const materials = [
        new THREE.MeshStandardMaterial({ color: 0x9370DB, roughness: 0.1, metalness: 0.9 }),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.7 }),
        new THREE.MeshStandardMaterial({ color: 0x87CEEB, roughness: 0.2, metalness: 0.8 }),
        new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x555555 }),
    ];


    for (let i = 0; i < 200; i++) {
        const material = materials[Math.floor(Math.random() * materials.length)].clone();
        const geometry = geometries[Math.floor(Math.random() * geometries.length)];
        const particle = new THREE.Mesh(geometry, material);
        
        particle.position.set(
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 40
        );

        particle.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        
        const scale = Math.random() * 0.9 + 0.5;
        particle.scale.set(scale, scale, scale);

        group.add(particle);
        particles.push({ 
            mesh: particle, 
            speed: Math.random() * 0.03 + 0.01,
            rotationSpeed: new THREE.Vector3(Math.random() * 0.01, Math.random() * 0.01, Math.random() * 0.01)
        });
    }
    
    // Animation
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
        const rect = currentMount.getBoundingClientRect();
        mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouseY = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }
    window.addEventListener('mousemove', handleMouseMove);

    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      particles.forEach((p) => {
        p.mesh.rotation.x += p.rotationSpeed.x;
        p.mesh.rotation.y += p.rotationSpeed.y;
        p.mesh.position.z += p.speed;
        if(p.mesh.position.z > 20) {
            p.mesh.position.z = -20;
            p.mesh.position.x = (Math.random() - 0.5) * 40;
            p.mesh.position.y = (Math.random() - 0.5) * 40;
        }
      });
      
      camera.position.x += (mouseX * 4 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 4 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);
      
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0 h-full w-full opacity-25" />;
};

export default SectionAnimation;
