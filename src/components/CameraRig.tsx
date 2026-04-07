import React, { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useScroll } from "@react-three/drei";

export const CameraRig: React.FC = () => {
  const { camera, mouse } = useThree();
  const scroll = useScroll(); // Requires ScrollControls parent
  
  // Base target position
  const targetZ = useRef(10);
  const startZ = 10;
  const endZ = -50; // Continuous movement along Z
  
  // Noise / Breathing refs
  const noiseRef = useRef(new THREE.Vector3(0, 0, 0));
  
  useFrame((state, delta) => {
    // 1. SCROLL MAPPING: Move camera forward based on scroll progress
    // scroll.offset is 0 to 1
    const progress = scroll.offset;
    const currentZ = THREE.MathUtils.lerp(startZ, endZ, progress);
    
    // 2. BREATHING MOTION: Subtle noise for handheld look
    const time = state.clock.getElapsedTime();
    const noiseX = Math.sin(time * 0.5) * 0.05;
    const noiseY = Math.cos(time * 0.7) * 0.05 + Math.sin(time * 1.2) * 0.02;
    const noiseZ = Math.sin(time * 0.3) * 0.05;
    
    // 3. MOUSE PARALLAX: Subtle sway responsive to cursor (Desktop only)
    const parallaxX = mouse.x * 0.5;
    const parallaxY = mouse.y * 0.2;
    
    // Combine everything
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, parallaxX + noiseX, 0.1);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, parallaxY + noiseY, 0.1);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, currentZ + noiseZ, 0.1);
    
    // Target look at point: look slightly ahead as we move
    const lookAtZ = currentZ - 5;
    camera.lookAt(0, 0, lookAtZ);
    
    // Add subtle tilt based on sway
    camera.rotation.z = Math.sin(time * 0.4) * 0.01 + mouse.x * 0.01;
  });

  return null;
};
