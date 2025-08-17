
"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const OperativeAnimation = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 3;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0x9f55ff, 30, 100);
    pointLight.position.set(-5, -5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x00d4ff, 20, 100);
    pointLight2.position.set(5, 5, -5);
    scene.add(pointLight2);
    
    // Objects
    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.IcosahedronGeometry(1, 64);
    const material = new THREE.MeshStandardMaterial({
        color: 0x8A2BE2,
        roughness: 0.1,
        metalness: 0.8,
        flatShading: true,
    });
    const mainBlob = new THREE.Mesh(geometry, material);
    group.add(mainBlob);

    const originalPositions = mainBlob.geometry.attributes.position.clone();
    
    // Animation
    const clock = new THREE.Clock();
    let mouseX = 0, mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = currentMount.getBoundingClientRect();
      mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }
    window.addEventListener('mousemove', handleMouseMove);


    const animate = () => {
      requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Deform the blob
      const positions = mainBlob.geometry.attributes.position.array;
      const time = elapsedTime * 2;
      for (let i = 0; i < positions.length; i += 3) {
        const p = new THREE.Vector3(originalPositions.getX(i/3), originalPositions.getY(i/3), originalPositions.getZ(i/3));
        
        const noise = 0.1 * Math.sin(p.x * 3 + time) + 
                      0.1 * Math.cos(p.y * 3 + time) + 
                      0.1 * Math.sin(p.z * 3 + time);
        p.addScaledVector(p.normalize(), noise);
        
        positions[i] = p.x;
        positions[i+1] = p.y;
        positions[i+2] = p.z;
      }
      mainBlob.geometry.attributes.position.needsUpdate = true;
      mainBlob.geometry.computeVertexNormals();
      
      const targetRotationX = mouseY * 0.4;
      const targetRotationY = mouseX * 0.4;

      group.rotation.y += (targetRotationY - group.rotation.y) * 0.05;
      group.rotation.x += (targetRotationX - group.rotation.x) * 0.05;
      mainBlob.rotation.z += 0.005;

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

  return <div ref={mountRef} className="absolute inset-0 z-0 h-full w-full opacity-50" />;
};

export default OperativeAnimation;
