import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// STATIC REUSABLE GEOMETRIES
const glassPoints = [
    new THREE.Vector2(0.1, -5.0),
    new THREE.Vector2(0.2, -4.5),
    new THREE.Vector2(0.3, -4.0),
    new THREE.Vector2(0.4, -3.5),
    new THREE.Vector2(1.5, -2.5),
    new THREE.Vector2(1.8, -1.5),
    new THREE.Vector2(2.0, 0.0),
    new THREE.Vector2(2.2, 2.0),
    new THREE.Vector2(2.5, 4.0),
    new THREE.Vector2(3.0, 5.0),
];

const glassGeo = new THREE.LatheGeometry(glassPoints, 32);
const eyeGeo = new THREE.SphereGeometry(0.6, 32, 32);
const irisGeo = new THREE.CircleGeometry(0.2, 32);
const liquidGeo = new THREE.CircleGeometry(1.5, 32);

export const HeroGlass: React.FC = () => {
    const glassRef = useRef<THREE.Group>(null);
    const eyeRef = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        const time = state.clock.getElapsedTime();
        
        // Subtle tilt / glass sway
        if (glassRef.current) {
            glassRef.current.rotation.x = Math.sin(time * 0.8) * 0.05;
            glassRef.current.rotation.z = Math.cos(time * 0.5) * 0.05;
        }

        // Eyeball rotation - blinks every few seconds
        if (eyeRef.current) {
            eyeRef.current.rotation.y += delta * 0.3;
            eyeRef.current.rotation.x += delta * 0.15;
            
            // Blink Scale
            const blinkScale = (Math.sin(time * 0.2) > 0.95) ? 0.1 : 1.0;
            eyeRef.current.scale.set(1, blinkScale, 1);
        }
    });

    const glassContent = useMemo(() => (
        <group position={[0, -0.5, 0]}>
            {/* GLASS MESH */}
            <mesh geometry={glassGeo}>
                <meshPhysicalMaterial 
                    color="#F5F5DC" 
                    transmission={0.9} 
                    thickness={1} 
                    roughness={0.1}
                    metalness={0.0}
                    ior={1.5}
                    transparent={true}
                    opacity={0.3}
                />
            </mesh>

            {/* EYEBALL ICE CUBE */}
            <group position={[0, -2.5, 0]}>
                <mesh ref={eyeRef} geometry={eyeGeo}>
                    <meshStandardMaterial color="#F5F5DC" roughness={0.1} />
                    
                    {/* IRIS / PUPIL */}
                    <mesh position={[0, 0, 0.5]} geometry={irisGeo}>
                        <meshBasicMaterial color="#000" />
                    </mesh>
                </mesh>
            </group>

            {/* LIQUID SURFACE (Static/Engraved feel) */}
            <mesh position={[0, -2.5, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={liquidGeo}>
                <meshStandardMaterial 
                    color="#000" 
                    transparent 
                    opacity={0.8} 
                    roughness={0} 
                    metalness={0.5} 
                />
            </mesh>
        </group>
    ), []);

    return (
        <group ref={glassRef}>
            {glassContent}
        </group>
    );
};
