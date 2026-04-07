import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls, Scroll, Stars } from "@react-three/drei";
import { CameraRig } from "./CameraRig";
import { BarWorld } from "./BarWorld";
import { HeroGlass } from "./HeroGlass";
import { CRTBartender } from "./CRTBartender";
import * as THREE from "three";

export const Scene: React.FC = () => {
    return (
        <Canvas
            gl={{ antialias: true, alpha: false, stencil: false }}
            id="the-canvas"
            style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%" }}
        >
            <color attach="background" args={["#000000"]} />
            <fog attach="fog" args={["#000000", 5, 60]} />
            
            {/* LIGHTING: Soft Cream Tone */}
            <ambientLight intensity={0.1} />
            <directionalLight 
                position={[10, 10, 5]} 
                intensity={1.0} 
                color="#F5F5DC" 
            />
            
            {/* POINT LIGHTS FOR ATMOSPHERE */}
            <pointLight position={[0, -2, 0]} intensity={0.5} color="#F5F5DC" />

            <Suspense fallback={null}>
                {/* 
                    SCROLL CONTROLS (Main Driver) 
                    Pages defines length of scroll (7 pages for cinematic depth)
                */}
                <ScrollControls pages={7} damping={1}>
                    <CameraRig />
                    
                    {/* THE WORLD */}
                    <BarWorld />
                    <HeroGlass />
                    <CRTBartender />
                    
                    {/* ADDITIONAL ATMOSPHERE (Floating ink shapes) */}
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                </ScrollControls>
            </Suspense>
        </Canvas>
    );
};
