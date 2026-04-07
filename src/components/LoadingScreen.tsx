import React, { useEffect, useState } from "react";

export const LoadingScreen: React.FC<{ progress: number; active: boolean }> = ({ progress, active }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If progress is complete, OR if there's nothing currently being loaded, hide the screen.
    if (progress === 100 || !active) {
      const timer = setTimeout(() => setLoading(false), 500);
      return () => clearTimeout(timer);
    }
  }, [progress, active]);

  if (!loading) return null;

  return (
    <div 
      id="loading-screen"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "#000",
        color: "#F5F5DC",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        fontFamily: "'Courier New', Courier, monospace",
        transition: "opacity 1s ease-in-out",
        opacity: loading ? 1 : 0,
        pointerEvents: "none"
      }}
    >
      <div style={{ fontSize: "1.2rem", letterSpacing: "0.2rem", marginBottom: "1rem" }}>
        LOADING CINEMATIC EXPERIENCE...
      </div>
      <div style={{ width: "200px", height: "1px", backgroundColor: "#333", position: "relative" }}>
        <div 
          style={{ 
            height: "100%", 
            backgroundColor: "#F5F5DC", 
            width: `${progress}%`,
            transition: "width 0.3s ease-out"
          }} 
        />
      </div>
      <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", opacity: 0.7 }}>
        {progress}%
      </div>
    </div>
  );
};
