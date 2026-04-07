import * as THREE from "three";

export const engravingShader = {
  uniforms: {
    lightDirection: { value: new THREE.Vector3(1, 1, 1) },
    colorBlack: { value: new THREE.Color(0, 0, 0) },
    colorCream: { value: new THREE.Color(0.96, 0.96, 0.86) }, // F5F5DC
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vViewPosition;

    void main() {
      vUv = uv;
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalMatrix * normal;
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vViewPosition;

    uniform vec3 lightDirection;
    uniform vec3 colorBlack;
    uniform vec3 colorCream;

    float getLuminance(vec3 color) {
      return dot(color, vec3(0.299, 0.587, 0.114));
    }

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 lightDir = normalize(lightDirection);
      float dotProduct = dot(normal, lightDir);
      
      // Simple N-Dot-L shading refined for high contrast
      float intensity = clamp(dotProduct * 0.5 + 0.5, 0.0, 1.0);
      
      // Add some "rim" light feel for chiaroscuro
      float rim = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
      intensity += pow(rim, 3.0) * 0.2;

      // Engraving / Hatching Logic
      // We simulate lines using sine waves on the UVs or Screen space
      // For a "woodcut" feel, screen-space lines often look more like a print
      vec2 screenUV = gl_FragCoord.xy / 100.0; // Scale for line density
      
      // Rotate lines slightly for a dynamic feel
      float angle = 0.7; // ~40 degrees
      float rotatedX = screenUV.x * cos(angle) - screenUV.y * sin(angle);
      
      float hatch = sin(rotatedX * 20.0); // Line frequency
      
      // Threshold the hatch based on intensity
      // Darker areas = thicker lines (less cream)
      // Thicker lines = hatch > (some value closer to 1)
      float threshold = (1.0 - intensity) * 2.0 - 1.0; 
      float line = step(threshold, hatch);

      vec3 finalColor = mix(colorBlack, colorCream, line);
      
      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
};
