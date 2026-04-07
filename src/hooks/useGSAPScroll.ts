import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGSAPScroll() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // We create a large scrollable div to drive the ScrollTrigger
    // The canvas will be fixed in the background
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // Smooth scrub
        onUpdate: (self) => {
          // This can be used to set global state if needed,
          // but usually we can just hook into the self.progress
        },
      });
    }, scrollContainerRef);

    return () => ctx.revert();
  }, []);

  return scrollContainerRef;
}
