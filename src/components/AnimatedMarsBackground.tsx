/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface AnimatedMarsBackgroundProps {
  activeSection: string;
}

// Pre-defined spatial states for Mars for cinematic storytelling
// These coordinates and settings adjust Mars mesh scale, position, axial tilt, and solar lighting
interface MarsTransformState {
  x: number;             // X offset of Mars center (-3 to 3 representation)
  y: number;             // Y offset
  z: number;             // Z offset
  scale: number;         // Scale multiplier of Mars
  rotYOffset: number;    // Rotational Y angle (to face specific landmarks like Olympus Mons or Marineris)
  tilt: number;          // Custom Z-axis tilt
  lightIntensity: number;// Main sunshine light intensity
  rimLightColor: number; // Hex code for rim light atmos color
  ambientIntensity: number; // Ambient light reflecting in the red dust
}

const DESKTOP_STATES: Record<string, MarsTransformState> = {
  hero: {
    x: 1.8,
    y: 0.1,
    z: 1.0,
    scale: 1.25,
    rotYOffset: 0,
    tilt: 25.19,
    lightIntensity: 2.8,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.6,
  },
  overview: {
    x: 2.0,
    y: 0.6,
    z: -0.2,
    scale: 0.95,
    rotYOffset: 120, // Spin to show interesting plains
    tilt: 20.0,
    lightIntensity: 2.2,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.5,
  },
  "sol-time": {
    x: -2.3,
    y: -0.2, // Move left so text is right
    z: 0.8,
    scale: 1.15,
    rotYOffset: 240, // Show opposite hemisphere
    tilt: 25.19,
    lightIntensity: 2.5,
    rimLightColor: 0x9333ea, // subtle purple light overlay represent transition times
    ambientIntensity: 0.7,
  },
  comparison: {
    x: 1.9,
    y: -0.1,
    z: 0.2,
    scale: 0.85,
    rotYOffset: 30,
    tilt: 18.0,
    lightIntensity: 1.8, // lower light, crescent view
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.45,
  },
  atmosphere: {
    x: 1.3,
    y: -0.9, // Move extremely close and slightly down so atmospheric rim covers background text
    z: 3.2,
    scale: 1.85,
    rotYOffset: 180,
    tilt: 25.19,
    lightIntensity: 3.2, // high intensity rim glow
    rimLightColor: 0xdf5d2c,
    ambientIntensity: 0.8,
  },
  water: {
    x: -1.7,
    y: 0.5,
    z: 3.0,
    scale: 1.7,
    rotYOffset: 95, // Face ancient lake deltas
    tilt: 30.0,
    lightIntensity: 2.6,
    rimLightColor: 0x3b82f6, // subtle blue atmospheric highlights for ancient water
    ambientIntensity: 0.6,
  },
  landmarks: {
    x: 1.6,
    y: -0.3,
    z: 4.0, // Zoom in massively to see volcanic bump elevations
    scale: 2.2,
    rotYOffset: 226, // Olympus Mons longitude coordinates!
    tilt: 18.65, // Align latitude
    lightIntensity: 3.0,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.5,
  },
  "real-images": {
    x: 2.3,
    y: -1.4, // Shift to bottom-right corner during gallery exploration
    z: -0.5,
    scale: 0.75,
    rotYOffset: 310,
    tilt: 25.19,
    lightIntensity: 1.5,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.4,
  },
  missions: {
    x: 0,
    y: -2.7, // Position at very bottom-center, making the curve feel like a horizon
    z: 3.5,
    scale: 2.4,
    rotYOffset: 50,
    tilt: 80.0, // Major tilt to simulate lander horizon looking north
    lightIntensity: 2.5,
    rimLightColor: 0xdf5d2c,
    ambientIntensity: 0.7,
  },
  future: {
    x: -1.6,
    y: 1.2, // Fly off to top-left, small and distant
    z: -2.0,
    scale: 0.45,
    rotYOffset: 160,
    tilt: 25.19,
    lightIntensity: 1.2, // cold sun
    rimLightColor: 0x9333ea,
    ambientIntensity: 0.3,
  },
};

// Scaled down positions for mobile viewports so Mars doesn't cover overlay text
const MOBILE_STATES: Record<string, MarsTransformState> = {
  hero: {
    x: 0,
    y: -1.0,
    z: -0.2,
    scale: 0.95,
    rotYOffset: 0,
    tilt: 25.19,
    lightIntensity: 2.4,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.6,
  },
  overview: {
    x: 0,
    y: -1.2,
    z: -0.5,
    scale: 0.75,
    rotYOffset: 120,
    tilt: 20.0,
    lightIntensity: 2.0,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.5,
  },
  "sol-time": {
    x: 0,
    y: -1.1,
    z: -0.4,
    scale: 0.8,
    rotYOffset: 240,
    tilt: 25.19,
    lightIntensity: 2.2,
    rimLightColor: 0x9333ea,
    ambientIntensity: 0.7,
  },
  comparison: {
    x: 0,
    y: -1.3,
    z: -0.6,
    scale: 0.65,
    rotYOffset: 30,
    tilt: 18.0,
    lightIntensity: 1.6,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.45,
  },
  atmosphere: {
    x: 0,
    y: -1.0,
    z: 1.0,
    scale: 1.2,
    rotYOffset: 180,
    tilt: 25.19,
    lightIntensity: 2.8,
    rimLightColor: 0xdf5d2c,
    ambientIntensity: 0.8,
  },
  water: {
    x: 0,
    y: -1.0,
    z: 0.8,
    scale: 1.1,
    rotYOffset: 95,
    tilt: 35.0,
    lightIntensity: 2.4,
    rimLightColor: 0x3b82f6,
    ambientIntensity: 0.6,
  },
  landmarks: {
    x: 0,
    y: -0.9,
    z: 1.5,
    scale: 1.3,
    rotYOffset: 226,
    tilt: 18.65,
    lightIntensity: 2.8,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.5,
  },
  "real-images": {
    x: 0,
    y: -1.4,
    z: -0.5,
    scale: 0.65,
    rotYOffset: 310,
    tilt: 25.19,
    lightIntensity: 1.5,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.4,
  },
  missions: {
    x: 0,
    y: -1.6,
    z: 0.8,
    scale: 1.3,
    rotYOffset: 50,
    tilt: 60.0,
    lightIntensity: 2.2,
    rimLightColor: 0xdf5d2c,
    ambientIntensity: 0.7,
  },
  future: {
    x: 0,
    y: -1.4,
    z: -1.0,
    scale: 0.5,
    rotYOffset: 160,
    tilt: 25.19,
    lightIntensity: 1.2,
    rimLightColor: 0x9333ea,
    ambientIntensity: 0.3,
  },
};

export function AnimatedMarsBackground({ activeSection }: AnimatedMarsBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [textureStatus, setTextureStatus] = useState<"loading" | "loaded" | "failed">("loading");

  // Monitor desktop vs mobile dimension gates
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    
    return () => {
      window.removeEventListener("resize", handleResize);
      mediaQuery.removeEventListener("change", listener);
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth || window.innerWidth;
    const height = containerRef.current.clientHeight || window.innerHeight;

    // 1. Scene
    const scene = new THREE.Scene();

    // 2. Camera setup - deep perspective field
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);

    // 4. State tracking for texture loading
    let isDisposed = false;

    // Advanced, highly detailed Procedural Textures as instant high-quality fallback
    const textureCanvas = document.createElement("canvas");
    textureCanvas.width = 1024;
    textureCanvas.height = 512;
    const ctx = textureCanvas.getContext("2d")!;
    
    // Smooth background gradient mirroring Mars' latitude temperature profile
    const baseGrad = ctx.createLinearGradient(0, 0, 0, textureCanvas.height);
    baseGrad.addColorStop(0, "#732915"); // Deep warm basalt rust at north
    baseGrad.addColorStop(0.5, "#96462b"); // Coarse iron-oxide clay copper at equator
    baseGrad.addColorStop(1, "#541e10"); // Frozen dark basalt rust at south
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, textureCanvas.width, textureCanvas.height);
    
    // Draw 45-50 organic dark basalt plains (e.g., Syrtis Major, Acidalia Planitia, Cimmeria)
    for (let j = 0; j < 45; j++) {
      const rx = Math.random() * textureCanvas.width;
      const ry = 80 + Math.random() * (textureCanvas.height - 160);
      const rr = 80 + Math.random() * 140;
      const grad = ctx.createRadialGradient(rx, ry, 0, rx, ry, rr);
      grad.addColorStop(0, "rgba(35, 18, 12, 0.85)"); // Deep magnetite iron-ore dark
      grad.addColorStop(0.4, "rgba(52, 28, 20, 0.5)"); // Muted transitional dark soil
      grad.addColorStop(1, "rgba(156, 70, 43, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Add 30 lighter copper/beige highland/desert patches
    for (let j = 0; j < 30; j++) {
      const rx = Math.random() * textureCanvas.width;
      const ry = 60 + Math.random() * (textureCanvas.height - 120);
      const rr = 40 + Math.random() * 90;
      const grad = ctx.createRadialGradient(rx, ry, 0, rx, ry, rr);
      grad.addColorStop(0, "rgba(188, 103, 71, 0.45)"); // Terracotta highlands
      grad.addColorStop(0.6, "rgba(156, 70, 43, 0.15)");
      grad.addColorStop(1, "rgba(115, 41, 21, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Advanced Mars dust storms (sweeping pale atmosphere curves)
    for (let j = 0; j < 8; j++) {
      const sy = 100 + Math.random() * (textureCanvas.height - 200);
      ctx.strokeStyle = "rgba(235, 190, 165, 0.07)";
      ctx.lineWidth = 15 + Math.random() * 30;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-100, sy);
      ctx.bezierCurveTo(
        textureCanvas.width * 0.25, sy - 80 + Math.random() * 160,
        textureCanvas.width * 0.75, sy - 80 + Math.random() * 160,
        textureCanvas.width + 100, sy
      );
      ctx.stroke();
    }

    // Polar ice caps (North & South dry ice)
    const northCap = ctx.createLinearGradient(0, 0, 0, 38);
    northCap.addColorStop(0, "rgba(255, 253, 248, 1.0)");
    northCap.addColorStop(0.6, "rgba(238, 225, 213, 0.95)");
    northCap.addColorStop(0.85, "rgba(165, 110, 90, 0.4)");
    northCap.addColorStop(1, "rgba(115, 41, 21, 0)");
    ctx.fillStyle = northCap;
    ctx.fillRect(0, 0, textureCanvas.width, 38);

    const southCap = ctx.createLinearGradient(0, textureCanvas.height - 35, 0, textureCanvas.height);
    southCap.addColorStop(0, "rgba(115, 41, 21, 0)");
    southCap.addColorStop(0.15, "rgba(165, 110, 90, 0.4)");
    southCap.addColorStop(0.4, "rgba(232, 218, 205, 0.95)");
    southCap.addColorStop(1, "rgba(255, 253, 248, 1.0)");
    ctx.fillStyle = southCap;
    ctx.fillRect(0, textureCanvas.height - 35, textureCanvas.width, 35);

    // Fine organic rocky/crater grains for concrete planetary roughness
    for (let i = 0; i < 4000; i++) {
      const px = Math.random() * textureCanvas.width;
      const py = Math.random() * textureCanvas.height;
      const size = 0.5 + Math.random() * 2;
      ctx.fillStyle = Math.random() > 0.6 ? "rgba(40, 20, 10, 0.25)" : "rgba(224, 180, 160, 0.2)";
      ctx.fillRect(px, py, size, size);
    }

    const marsTexture = new THREE.CanvasTexture(textureCanvas);

    // Bump Map
    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = 1024;
    bumpCanvas.height = 512;
    const bumpCtx = bumpCanvas.getContext("2d")!;
    bumpCtx.fillStyle = "#808080";
    bumpCtx.fillRect(0, 0, bumpCanvas.width, bumpCanvas.height);

    // Draw Olympus Mons high profile caldera
    const olympusX = (226.2 / 360) * bumpCanvas.width;
    const olympusY = (1.0 - (18.65 + 90) / 180) * bumpCanvas.height;
    const olympusGrad = bumpCtx.createRadialGradient(olympusX, olympusY, 0, olympusX, olympusY, 30);
    olympusGrad.addColorStop(0, "rgba(255, 255, 255, 1.0)"); // Maximum altitude peak
    olympusGrad.addColorStop(0.35, "rgba(195, 195, 195, 0.6)");
    olympusGrad.addColorStop(1, "rgba(128, 128, 128, 0)");
    bumpCtx.fillStyle = olympusGrad;
    bumpCtx.beginPath();
    bumpCtx.arc(olympusX, olympusY, 30, 0, Math.PI * 2);
    bumpCtx.fill();

    // Draw three nearby Tharsis Montes volcanoes (Ascraeus, Pavonis, Arsia)
    const tharsisPoints = [
      { lon: 255.4, lat: 11.2 },
      { lon: 247.0, lat: 0.8 },
      { lon: 239.0, lat: -8.4 }
    ];
    tharsisPoints.forEach(pt => {
      const tx = (pt.lon / 360) * bumpCanvas.width;
      const ty = (1.0 - (pt.lat + 90) / 180) * bumpCanvas.height;
      const tGrad = bumpCtx.createRadialGradient(tx, ty, 0, tx, ty, 15);
      tGrad.addColorStop(0, "rgba(235, 235, 235, 0.85)");
      tGrad.addColorStop(0.4, "rgba(175, 175, 175, 0.4)");
      tGrad.addColorStop(1, "rgba(128, 128, 128, 0)");
      bumpCtx.fillStyle = tGrad;
      bumpCtx.beginPath();
      bumpCtx.arc(tx, ty, 15, 0, Math.PI * 2);
      bumpCtx.fill();
    });

    // Valles Marineris canyon cut (dark trench near equator)
    const canyonStartX = (260 / 360) * bumpCanvas.width;
    const canyonEndX = (310 / 360) * bumpCanvas.width;
    const canyonY = (1.0 - (-13.9 + 90) / 180) * bumpCanvas.height;
    bumpCtx.strokeStyle = "rgba(15, 15, 15, 0.85)";
    bumpCtx.lineWidth = 12;
    bumpCtx.lineCap = "round";
    bumpCtx.beginPath();
    bumpCtx.moveTo(canyonStartX, canyonY);
    bumpCtx.lineTo(canyonEndX, canyonY);
    bumpCtx.stroke();

    for (let i = 0; i < 90; i++) {
      const x = Math.random() * bumpCanvas.width;
      const y = Math.random() * bumpCanvas.height;
      const r = 8 + Math.random() * 24;
      const grad = bumpCtx.createRadialGradient(x, y, r * 0.4, x, y, r);
      grad.addColorStop(0, "rgba(60, 60, 60, 0.3)");
      grad.addColorStop(0.5, "rgba(220, 220, 220, 0.45)");
      grad.addColorStop(1, "rgba(128, 128, 128, 0)");
      bumpCtx.fillStyle = grad;
      bumpCtx.beginPath();
      bumpCtx.arc(x, y, r, 0, Math.PI * 2);
      bumpCtx.fill();
    }

    const marsBumpMap = new THREE.CanvasTexture(bumpCanvas);

    // 5. Mars Sphere Setup
    const sphereGeometry = new THREE.SphereGeometry(2, 64, 64);
    const marsMaterial = new THREE.MeshStandardMaterial({
      map: marsTexture,
      bumpMap: marsBumpMap,
      bumpScale: 0.08,
      roughness: 0.92, // coarse non-glossy basalt sand
      metalness: 0.08,
    });
    const marsMesh = new THREE.Mesh(sphereGeometry, marsMaterial);
    scene.add(marsMesh);

    // Asynchronously load real high-definition NASA planetary maps
    const textureLoader = new THREE.TextureLoader();
    const cdnColorMap = "https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/planets/mars_1k_color.jpg";
    const cdnTopoMap = "https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/planets/mars_1k_topo.jpg";

    textureLoader.load(
      cdnColorMap,
      (loadedMap) => {
        if (isDisposed) return;
        loadedMap.colorSpace = THREE.SRGBColorSpace;
        marsMaterial.map = loadedMap;
        marsMaterial.needsUpdate = true;
        
        // Success of color map, now load topographical bump
        textureLoader.load(
          cdnTopoMap,
          (loadedBump) => {
            if (isDisposed) return;
            marsMaterial.bumpMap = loadedBump;
            marsMaterial.bumpScale = 0.06;
            marsMaterial.needsUpdate = true;
            setTextureStatus("loaded");
          },
          undefined,
          (err) => {
            console.warn("Telemetry topo map failed. Keeping custom high-res procedural bump map.", err);
            setTextureStatus("loaded"); // Color loaded is already a massive realism leap!
          }
        );
      },
      undefined,
      (err) => {
        console.warn("Planetary satellite maps failed to fetch over orbital link. Keeping robust procedural maps active.", err);
        setTextureStatus("failed");
      }
    );

    // 6. Atmospheric Halo Core
    const atmosGeometry = new THREE.SphereGeometry(2.06, 32, 32);
    const atmosMaterial = new THREE.MeshBasicMaterial({
      color: 0xdf5d2c,
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide,
    });
    const atmosMesh = new THREE.Mesh(atmosGeometry, atmosMaterial);
    scene.add(atmosMesh);

    // 7. Interactive Dust Particle System (Atmosphere feeling)
    const dustGeometry = new THREE.BufferGeometry();
    const dustCount = 180;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustSpeeds: number[] = [];
    
    for (let i = 0; i < dustCount * 3; i += 3) {
      // Dust clouds floats slightly outside Mars globe
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.3 + Math.random() * 4;
      dustPositions[i] = Math.cos(angle) * radius;
      dustPositions[i + 1] = (Math.random() - 0.5) * 4;
      dustPositions[i + 2] = Math.sin(angle) * radius;
      
      dustSpeeds.push((Math.random() - 0.5) * 0.15); // drift velocity
    }
    
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({
      color: 0xe0733d,
      size: 0.025,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const dustParticles = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustParticles);

    // 8. Distant Deep Star Field
    const starsBufferGeometry = new THREE.BufferGeometry();
    const starsCount = 500;
    const starsPositions = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i += 3) {
      const r = 15 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      starsPositions[i] = r * Math.sin(phi) * Math.cos(theta);
      starsPositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      starsPositions[i + 2] = r * Math.cos(phi);
    }
    starsBufferGeometry.setAttribute("position", new THREE.BufferAttribute(starsPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.02,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });
    const starsPoints = new THREE.Points(starsBufferGeometry, starsMaterial);
    scene.add(starsPoints);

    // 9. Lighting Setup
    const sunLight = new THREE.DirectionalLight(0xfff4e6, 3.2); // Searing direct sunlight
    sunLight.position.set(6, 2, 4);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xffddcc, 1.5); // Highly dramatic back lighting
    rimLight.position.set(-6, -1, -4);
    scene.add(rimLight);

    const ambientLight = new THREE.AmbientLight(0x1a0f0d, 0.35); // Keep shadowed hemisphere dark & realistic
    scene.add(ambientLight);

    // 10. Mouse Interaction offsets
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      if (reducedMotion) return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX = x * 0.35;
      mouseY = -y * 0.35;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // 11. Core Animation loop with dynamic transition interpolation (Lerping)
    let animationFrameId = 0;
    const clock = new THREE.Clock();

    // Setup active state variables
    const currentTransform = {
      x: 0,
      y: 0,
      z: 0,
      scale: 1.0,
      rotYOffset: 0,
      tilt: 25.19,
      lightIntensity: 2.5,
      ambientIntensity: 0.6,
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const delta = clock.getDelta();

      // Determine active target state relative to desktop vs mobile profile
      const stateSource = isMobile ? MOBILE_STATES : DESKTOP_STATES;
      const targetState = stateSource[activeSection] || stateSource["hero"];

      // Smooth Lerp coefficients for cinematic easing
      const lerpFactor = reducedMotion ? 0.015 : 0.045; // slightly slower transitions if requested

      // Linearly interpolate current values to target state values
      currentTransform.x += (targetState.x - currentTransform.x) * lerpFactor;
      currentTransform.y += (targetState.y - currentTransform.y) * lerpFactor;
      currentTransform.z += (targetState.z - currentTransform.z) * lerpFactor;
      currentTransform.scale += (targetState.scale - currentTransform.scale) * lerpFactor;
      currentTransform.tilt += (targetState.tilt - currentTransform.tilt) * lerpFactor;
      currentTransform.lightIntensity += (targetState.lightIntensity - currentTransform.lightIntensity) * lerpFactor;
      currentTransform.ambientIntensity += (targetState.ambientIntensity - currentTransform.ambientIntensity) * lerpFactor;

      // Calculate smooth target Y rotation representing base rotation offset + planetary spin
      const basePulseRotation = reducedMotion ? elapsedTime * 0.02 : elapsedTime * 0.05;
      const targetRotY = THREE.MathUtils.degToRad(targetState.rotYOffset) + basePulseRotation;
      
      // Handle modular wrapping of rotation angle to prevent reverse rotation jank
      let diffRot = targetRotY - marsMesh.rotation.y;
      // Normalise diff to -PI to PI
      diffRot = Math.atan2(Math.sin(diffRot), Math.cos(diffRot));
      marsMesh.rotation.y += diffRot * lerpFactor;

      // Apply interpolated positions to Mars mesh and atmos ring
      marsMesh.position.set(currentTransform.x + mouseX, currentTransform.y + mouseY, currentTransform.z);
      marsMesh.scale.setScalar(currentTransform.scale);
      
      // Tilting setting
      marsMesh.rotation.z = THREE.MathUtils.degToRad(currentTransform.tilt);

      atmosMesh.position.copy(marsMesh.position);
      atmosMesh.scale.setScalar(currentTransform.scale * 1.03); // slightly larger

      // Interpolate atmospheric material parameters or color
      atmosMaterial.color.setHex(targetState.rimLightColor);

      // Interpolate illumination values
      sunLight.intensity = currentTransform.lightIntensity;
      ambientLight.intensity = currentTransform.ambientIntensity;

      // Animate floating dust particles
      const positions = dustGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < dustCount; i++) {
        const idxY = i * 3 + 1;
        // Drift up and down
        positions[idxY] += dustSpeeds[i] * 0.05;
        if (Math.abs(positions[idxY]) > 3) {
          positions[idxY] = -positions[idxY]; // wrap around
        }
      }
      dustGeometry.attributes.position.needsUpdate = true;
      
      // Slow background stars rotation to make cosmos feel infinite
      starsPoints.rotation.y = elapsedTime * 0.005;

      // Animate lighting coordinates slightly over time (oscillations)
      const sunPulse = Math.sin(elapsedTime * 0.1) * 0.5;
      sunLight.position.set(6 + sunPulse, 2, 4 + sunPulse);

      renderer.render(scene, camera);
    };

    animate();

    // 12. Handles custom resizing
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const entry = entries[0];
      const newWidth = Math.floor(entry.contentRect.width);
      const newHeight = Math.floor(entry.contentRect.height);

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    resizeObserver.observe(containerRef.current);

    return () => {
      isDisposed = true;
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);

      sphereGeometry.dispose();
      marsMaterial.dispose();
      marsTexture.dispose();
      marsBumpMap.dispose();
      atmosGeometry.dispose();
      atmosMaterial.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      starsBufferGeometry.dispose();
      starsMaterial.dispose();
    };
  }, [reducedMotion, isMobile, activeSection]);

  return (
    <div ref={containerRef} className="fixed inset-0 w-full h-full select-none z-0 overflow-hidden pointer-events-none bg-radial from-stone-950 via-[#0a0504] to-black">
      {/* 3D background canvas */}
      <canvas ref={canvasRef} className="w-full h-full block" />
      
      {/* Absolute telemetry backdrop elements to emphasize Space Theme */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 flex items-center gap-1.5 opacity-35 select-none pointer-events-none">
        <div className="h-[1px] w-12 bg-stone-800" />
        <span className="font-mono text-[8px] tracking-[0.25em] text-stone-600">ORBITAL // ACTIVE_TELEMETRY</span>
        <div className="h-[1px] w-12 bg-stone-800" />
      </div>

      {/* Texture state loading feedback */}
      <div className="absolute bottom-8 right-8 font-mono text-[9px] tracking-wider text-stone-500/75 flex items-center gap-2 select-none pointer-events-none">
        <div className={`w-1.5 h-1.5 rounded-full ${
          textureStatus === "loaded" ? "bg-emerald-500/80" :
          textureStatus === "failed" ? "bg-amber-600/80 animate-pulse" : "bg-orange-500/80 animate-ping"
        }`} />
        <span>
          MAP SOURCE: {
            textureStatus === "loaded" ? "NASA JPL 1K SURFACE SATELLITE (C-928)" :
            textureStatus === "failed" ? "PROCEDURAL HIGHLAND FALLBACK (SOL_BASE)" : "ACQUIRING TELESCOPIC RASTER FEED..."
          }
        </span>
      </div>
    </div>
  );
}
