import React from "react";
import { useProgress } from "@react-three/drei";
import { Scene } from "./components/Scene";
import { LoadingScreen } from "./components/LoadingScreen";
import "./index.css";

const App: React.FC = () => {
    // Drei's useProgress hook for automatic asset tracking
    const { progress, active } = useProgress();

    // Use memo to prevent Scene remounting when loading progress updates
    const memoizedScene = React.useMemo(() => <Scene />, []);

    return (
        <div style={{ width: "100vw", height: "100vh", backgroundColor: "#000" }}>
            {/* OVERLAYS */}
            <LoadingScreen progress={Math.round(progress)} active={active} />
            
            {/* 3D SCENE */}
            {memoizedScene}
            
            {/* INSTRUCTIONS / BRANDING (Minimalist Tattoo Print Style) */}
            <div 
              style={{
                position: "absolute",
                bottom: "5%",
                left: "5%",
                color: "#F5F5DC",
                fontFamily: "monospace",
                pointerEvents: "none",
                fontSize: "0.8rem",
                letterSpacing: "0.1rem",
                opacity: 0.5,
              }}
            >
              SCROLL TO MOVE THROUGH THE VOID / (C) CINEMATIC 2026
            </div>
        </div>
    );
};

export default App;
