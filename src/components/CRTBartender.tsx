import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { inkNoiseShader } from "../shaders/inkNoiseShader";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";

const InkNoiseMaterial = shaderMaterial(
  inkNoiseShader.uniforms,
  inkNoiseShader.vertexShader,
  inkNoiseShader.fragmentShader
);

extend({ InkNoiseMaterial });

export const CRTBartender: React.FC = () => {
    const meshRef = useRef<THREE.Group>(null);
    const screenMaterialRef = useRef<any>(null);

    useFrame((state, delta) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            // Subtle breathing/flicker
            meshRef.current.position.y = -1 + Math.sin(time * 1.5) * 0.1;
            meshRef.current.rotation.y = Math.sin(time * 0.5) * 0.05;
        }
        
        if (screenMaterialRef.current) {
            screenMaterialRef.current.uTime = time;
        }
    });

    return (
        <group ref={meshRef} position={[0, -1, -15]}>
            {/* TV CASING (Engraved feel) */}
            <mesh>
                <boxGeometry args={[4, 3, 3]} />
                <meshStandardMaterial color="#000" roughness={0.9} metalness={0.1} />
            </mesh>

            {/* SCREEN (Ink Noise) */}
            <mesh position={[0, 0, 1.51]}>
                <planeGeometry args={[3.6, 2.6]} />
                <inkNoiseMaterial ref={screenMaterialRef} />
            </mesh>

            {/* ANTENNAE */}
            <mesh position={[1, 1.8, 0]} rotation={[0, 0, -0.5]}>
                <cylinderGeometry args={[0.02, 0.02, 2]} />
                <meshBasicMaterial color="#F5F5DC" />
            </mesh>
            <mesh position={[-1, 1.8, 0]} rotation={[0, 0, 0.5]}>
                <cylinderGeometry args={[0.02, 0.02, 2]} />
                <meshBasicMaterial color="#F5F5DC" />
            </mesh>
        </group>
    );
};

// Add JSX namespace for custom material
declare global {
  namespace JSX {
    interface IntrinsicElements {
      inkNoiseMaterial: any;
    }
  }
}
