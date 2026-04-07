import { useState, useEffect } from "react";

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const normalizedScroll = height > 0 ? scrollY / height : 0;
      setProgress(normalizedScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return progress;
}
