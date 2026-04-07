import React, { useMemo } from "react";
import * as THREE from "three";
import { engravingShader } from "../shaders/engravingShader";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";

const EngravedBarMaterial = shaderMaterial(
  engravingShader.uniforms,
  engravingShader.vertexShader,
  engravingShader.fragmentShader
);

extend({ EngravedBarMaterial });

// STATIC REUSABLE OBJECTS
const LIGHT_DIRECTION = new THREE.Vector3(1, 4, 1);
const CREAM_COLOR = new THREE.Color("#F5F5DC");
const BLACK_COLOR = new THREE.Color("#000000");

// GEOMETRIES (Created once)
const planeGeo = new THREE.PlaneGeometry(10, 20, 10, 10);
const frontGeo = new THREE.BoxGeometry(10, 2, 0.1);
const sideGeo = new THREE.PlaneGeometry(20, 2, 5, 5);
const skyGeo = new THREE.PlaneGeometry(30, 20);
const depthGeo = new THREE.PlaneGeometry(500, 500);

export const BarWorld: React.FC = () => {
  // Create a long bar counter that repeats
  const segments = 10;
  const segmentLength = 20;

  const instances = useMemo(() => {
    const arr = [];
    for (let i = 0; i < segments; i++) {
        arr.push(i * -segmentLength);
    }
    return arr;
  }, []);

  const worldContent = useMemo(() => (
    <group>
      {instances.map((z, i) => (
        <React.Fragment key={i}>
            {/* COUNTER SURFACE */}
            <mesh position={[0, -2, z]} rotation={[-Math.PI / 2, 0, 0]} geometry={planeGeo}>
                <engravedBarMaterial 
                    lightDirection={LIGHT_DIRECTION}
                    colorCream={CREAM_COLOR}
                    colorBlack={BLACK_COLOR}
                />
            </mesh>
            
            {/* COUNTER FRONT */}
            <mesh position={[0, -3, z + 10]} rotation={[0, 0, 0]} geometry={frontGeo}>
                <engravedBarMaterial 
                    lightDirection={LIGHT_DIRECTION}
                    colorCream={CREAM_COLOR}
                    colorBlack={BLACK_COLOR}
                />
            </mesh>
 
            {/* SIDE PANELS / ENGRAVED WOOD ELEMENTS */}
            <mesh position={[5.1, -2, z]} rotation={[0, -Math.PI / 2, 0]} geometry={sideGeo}>
                <engravedBarMaterial 
                    lightDirection={LIGHT_DIRECTION}
                    colorCream={CREAM_COLOR}
                    colorBlack={BLACK_COLOR}
                />
            </mesh>
            <mesh position={[-5.1, -2, z]} rotation={[0, Math.PI / 2, 0]} geometry={sideGeo}>
                <engravedBarMaterial 
                    lightDirection={LIGHT_DIRECTION}
                    colorCream={CREAM_COLOR}
                    colorBlack={BLACK_COLOR}
                />
            </mesh>
            
            {/* ATMOSPHERIC PLANES ("Ink Blot" fogs) */}
            <mesh position={[0, 4, z - 10]} rotation={[0, 0, 0]} geometry={skyGeo}>
                <meshBasicMaterial 
                  color="black" 
                  transparent 
                  opacity={0.3} 
                  fog={true}
                />
            </mesh>
        </React.Fragment>
      ))}
      
      {/* BACKGROUND DEPTH PLANE */}
      <mesh position={[0, 0, -200]} geometry={depthGeo}>
        <meshBasicMaterial color="black" />
      </mesh>
    </group>
  ), [instances]);

  return worldContent;
};

// Add JSX namespace for custom material
declare global {
  namespace JSX {
    interface IntrinsicElements {
      engravedBarMaterial: any;
    }
  }
}
