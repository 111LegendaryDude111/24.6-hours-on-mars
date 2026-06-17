/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { createMarsReliefMaps } from "./marsReliefMaps";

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
  ambientIntensity: number; // Relative ambient dust fill, scaled down at render time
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
    x: -5.4,
    y: -2.8, // Keep Mars visible at the lower-left edge behind the clock panels
    z: -1.7,
    scale: 0.55,
    rotYOffset: 240, // Show opposite hemisphere
    tilt: 25.19,
    lightIntensity: 2.5,
    rimLightColor: 0x9333ea, // subtle purple light overlay represent transition times
    ambientIntensity: 0.7,
  },
  comparison: {
    x: 5.8,
    y: -3.0,
    z: -1.8,
    scale: 0.52,
    rotYOffset: 30,
    tilt: 18.0,
    lightIntensity: 1.8, // lower light, crescent view
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.45,
  },
  atmosphere: {
    x: 5.6,
    y: -2.4,
    z: -1.6,
    scale: 0.6,
    rotYOffset: 180,
    tilt: 25.19,
    lightIntensity: 2.85,
    rimLightColor: 0xdf5d2c,
    ambientIntensity: 0.72,
  },
  water: {
    x: -5.8,
    y: -3.0,
    z: -1.8,
    scale: 0.54,
    rotYOffset: 95, // Face ancient lake deltas
    tilt: 30.0,
    lightIntensity: 2.6,
    rimLightColor: 0x3b82f6, // subtle blue atmospheric highlights for ancient water
    ambientIntensity: 0.6,
  },
  landmarks: {
    x: 5.6,
    y: -2.6,
    z: -1.7,
    scale: 0.6,
    rotYOffset: 226, // Olympus Mons longitude coordinates!
    tilt: 18.65, // Align latitude
    lightIntensity: 2.65,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.5,
  },
  "real-images": {
    x: 5.6,
    y: -2.8, // Shift to the lower-right edge during gallery exploration
    z: -1.9,
    scale: 0.52,
    rotYOffset: 310,
    tilt: 25.19,
    lightIntensity: 1.5,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.4,
  },
  missions: {
    x: 4.8,
    y: -3.0, // Position near the lower-right edge during mission browsing
    z: -1.7,
    scale: 0.62,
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
    x: 0.25,
    y: -4.0,
    z: -1.3,
    scale: 0.42,
    rotYOffset: 240,
    tilt: 25.19,
    lightIntensity: 2.2,
    rimLightColor: 0x9333ea,
    ambientIntensity: 0.7,
  },
  comparison: {
    x: 0.2,
    y: -4.0,
    z: -1.45,
    scale: 0.36,
    rotYOffset: 30,
    tilt: 18.0,
    lightIntensity: 1.6,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.45,
  },
  atmosphere: {
    x: 0.25,
    y: -4.1,
    z: -1.35,
    scale: 0.4,
    rotYOffset: 180,
    tilt: 25.19,
    lightIntensity: 2.5,
    rimLightColor: 0xdf5d2c,
    ambientIntensity: 0.72,
  },
  water: {
    x: 0.2,
    y: -4.15,
    z: -1.3,
    scale: 0.42,
    rotYOffset: 95,
    tilt: 35.0,
    lightIntensity: 2.4,
    rimLightColor: 0x3b82f6,
    ambientIntensity: 0.6,
  },
  landmarks: {
    x: 0.25,
    y: -4.1,
    z: -1.25,
    scale: 0.44,
    rotYOffset: 226,
    tilt: 18.65,
    lightIntensity: 2.45,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.5,
  },
  "real-images": {
    x: 0.2,
    y: -4.05,
    z: -1.45,
    scale: 0.36,
    rotYOffset: 310,
    tilt: 25.19,
    lightIntensity: 1.5,
    rimLightColor: 0xe0733d,
    ambientIntensity: 0.4,
  },
  missions: {
    x: 0.25,
    y: -4.2,
    z: -1.25,
    scale: 0.44,
    rotYOffset: 50,
    tilt: 60.0,
    lightIntensity: 2.2,
    rimLightColor: 0xdf5d2c,
    ambientIntensity: 0.7,
  },
  future: {
    x: 0.2,
    y: -3.8,
    z: -1.65,
    scale: 0.32,
    rotYOffset: 160,
    tilt: 25.19,
    lightIntensity: 1.2,
    rimLightColor: 0x9333ea,
    ambientIntensity: 0.3,
  },
};

const MARS_ALBEDO_MAP_URL = "/assets/mars/mars_albedo_4k.jpg";
const MARS_SPHERE_WIDTH_SEGMENTS = 160;
const MARS_SPHERE_HEIGHT_SEGMENTS = 96;
const MARS_DISPLACEMENT_SCALE = 0.09;
const MARS_AMBIENT_LIGHT_SCALE = 0.12;
const MARS_RIM_LIGHT_SCALE = 0.055;
const MARS_ATMOSPHERE_INTENSITY_SCALE = 0.024;
const MARS_DUST_CLOUD_RADIUS = 2.075;
const MARS_DUST_CLOUD_OPACITY = 0.26;
const MARS_DUST_CLOUD_SPIN = 0.018;
const MARS_RENDERER_MAX_PIXEL_RATIO = 2;
const MARS_MOBILE_RENDERER_MAX_PIXEL_RATIO = 1.5;
const MARS_POSTPROCESSING_MAX_PIXEL_RATIO = 1.35;
const MARS_BLOOM_STRENGTH = 0.14;
const MARS_BLOOM_RADIUS = 0.72;
const MARS_BLOOM_THRESHOLD = 0.08;
const MARS_BLOOM_MIX = 0.12;
const MARS_BLOOM_ATMOSPHERE_INTENSITY = 0.4;
const MARS_VIGNETTE_STRENGTH = 0.1;
const MARS_GRAIN_STRENGTH = 0.009;
const MARS_MOUSE_PARALLAX_OFFSET = 0.28;
const MARS_MOUSE_JERK_IMPULSE = 1.8;
const MARS_MOUSE_JERK_MAX_OFFSET = 0.16;
const MARS_MOUSE_JERK_ROTATION = 0.35;
const MARS_MOUSE_JERK_MAX_ROTATION = 0.08;
const MARS_MOUSE_JERK_DAMPING = 0.82;

const MARS_SUBTLE_POSTPROCESSING_SHADER = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uVignetteStrength: { value: MARS_VIGNETTE_STRENGTH },
    uGrainStrength: { value: MARS_GRAIN_STRENGTH },
  },
  vertexShader: `
    varying vec2 vUv;

    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform float uVignetteStrength;
    uniform float uGrainStrength;

    varying vec2 vUv;

    float random(vec2 co) {
      return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453123);
    }

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      vec2 centeredUv = vUv - 0.5;
      float vignette = smoothstep(0.2, 0.72, dot(centeredUv, centeredUv) * 2.0);
      float grain = random(vUv * uResolution + uTime * 13.0) - 0.5;

      color.rgb *= 1.0 - vignette * uVignetteStrength;
      color.rgb += grain * uGrainStrength;
      gl_FragColor = color;
    }
  `,
};

const MARS_BLOOM_COMPOSITE_SHADER = {
  uniforms: {
    tDiffuse: { value: null },
    uBloomTexture: { value: null },
    uBloomMix: { value: MARS_BLOOM_MIX },
  },
  vertexShader: `
    varying vec2 vUv;

    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform sampler2D uBloomTexture;
    uniform float uBloomMix;

    varying vec2 vUv;

    void main() {
      vec4 baseColor = texture2D(tDiffuse, vUv);
      vec3 bloomColor = texture2D(uBloomTexture, vUv).rgb;
      gl_FragColor = vec4(baseColor.rgb + bloomColor * uBloomMix, baseColor.a);
    }
  `,
};

function createMarsDustCloudTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  let seed = 2462405;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 9; i++) {
    const y = 78 + random() * (canvas.height - 156);
    ctx.strokeStyle = `rgba(236, 183, 126, ${0.08 + random() * 0.08})`;
    ctx.lineWidth = 14 + random() * 24;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-140, y);
    ctx.bezierCurveTo(
      canvas.width * 0.22,
      y - 90 + random() * 180,
      canvas.width * 0.58,
      y - 80 + random() * 160,
      canvas.width + 140,
      y - 28 + random() * 56,
    );
    ctx.stroke();
  }

  for (let i = 0; i < 34; i++) {
    const x = random() * canvas.width;
    const y = 48 + random() * (canvas.height - 96);
    const radiusX = 38 + random() * 110;
    const radiusY = 8 + random() * 28;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.22 + random() * 0.44);
    ctx.scale(1, radiusY / radiusX);
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radiusX);
    gradient.addColorStop(0, "rgba(236, 192, 142, 0.22)");
    gradient.addColorStop(0.55, "rgba(222, 150, 88, 0.08)");
    gradient.addColorStop(1, "rgba(222, 150, 88, 0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, radiusX, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (let i = 0; i < 700; i++) {
    const alpha = 0.025 + random() * 0.055;
    ctx.fillStyle = `rgba(241, 180, 119, ${alpha})`;
    ctx.fillRect(random() * canvas.width, random() * canvas.height, 1 + random() * 2.5, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

function getMarsRendererPixelRatio(isMobile: boolean) {
  return Math.min(
    window.devicePixelRatio,
    isMobile ? MARS_MOBILE_RENDERER_MAX_PIXEL_RATIO : MARS_RENDERER_MAX_PIXEL_RATIO
  );
}

export function AnimatedMarsBackground({ activeSection }: AnimatedMarsBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [textureStatus, setTextureStatus] = useState<"loading" | "loaded" | "failed">("loading");
  const activeSectionRef = useRef(activeSection);
  const reducedMotionRef = useRef(false);
  const isMobileRef = useRef(false);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  // Monitor desktop vs mobile dimension gates
  useEffect(() => {
    const handleResize = () => {
      isMobileRef.current = window.innerWidth < 1024;
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mediaQuery.matches;
    const listener = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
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
    const bloomScene = new THREE.Scene();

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
    renderer.setPixelRatio(getMarsRendererPixelRatio(isMobileRef.current));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.setClearColor(0x000000, 0);

    const composer = new EffectComposer(renderer);
    composer.setPixelRatio(Math.min(window.devicePixelRatio, MARS_POSTPROCESSING_MAX_PIXEL_RATIO));
    composer.setSize(width, height);

    const renderPass = new RenderPass(scene, camera);
    const bloomComposer = new EffectComposer(renderer);
    bloomComposer.renderToScreen = false;
    bloomComposer.setPixelRatio(Math.min(window.devicePixelRatio, MARS_POSTPROCESSING_MAX_PIXEL_RATIO));
    bloomComposer.setSize(width, height);

    const bloomRenderPass = new RenderPass(bloomScene, camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      MARS_BLOOM_STRENGTH,
      MARS_BLOOM_RADIUS,
      MARS_BLOOM_THRESHOLD
    );
    const bloomCompositePass = new ShaderPass(MARS_BLOOM_COMPOSITE_SHADER);
    const subtlePostPass = new ShaderPass(MARS_SUBTLE_POSTPROCESSING_SHADER);
    const outputPass = new OutputPass();
    bloomCompositePass.uniforms.uBloomTexture.value = bloomComposer.renderTarget2.texture;
    subtlePostPass.uniforms.uResolution.value.set(width, height);

    bloomComposer.addPass(bloomRenderPass);
    bloomComposer.addPass(bloomPass);

    composer.addPass(renderPass);
    composer.addPass(bloomCompositePass);
    composer.addPass(subtlePostPass);
    composer.addPass(outputPass);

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

    const { elevationMap: marsElevationMap, normalMap: marsNormalMap } = createMarsReliefMaps();

    // 5. Mars Sphere Setup
    const sphereGeometry = new THREE.SphereGeometry(2, MARS_SPHERE_WIDTH_SEGMENTS, MARS_SPHERE_HEIGHT_SEGMENTS);
    const marsMaterial = new THREE.MeshStandardMaterial({
      map: marsTexture,
      normalMap: marsNormalMap,
      normalScale: new THREE.Vector2(0.78, 0.78),
      displacementMap: marsElevationMap,
      displacementScale: MARS_DISPLACEMENT_SCALE,
      displacementBias: -MARS_DISPLACEMENT_SCALE / 2,
      roughness: 0.92, // coarse non-glossy basalt sand
      metalness: 0.08,
    });
    const marsMesh = new THREE.Mesh(sphereGeometry, marsMaterial);
    scene.add(marsMesh);

    // 6. Thin dust/cloud shell above the displaced surface.
    const dustCloudTexture = createMarsDustCloudTexture();
    const dustCloudGeometry = new THREE.SphereGeometry(MARS_DUST_CLOUD_RADIUS, 96, 64);
    const dustCloudMaterial = new THREE.MeshLambertMaterial({
      map: dustCloudTexture,
      color: 0xf0b27a,
      transparent: true,
      opacity: MARS_DUST_CLOUD_OPACITY,
      depthWrite: false,
      side: THREE.FrontSide,
    });
    const dustCloudMesh = new THREE.Mesh(dustCloudGeometry, dustCloudMaterial);
    dustCloudMesh.renderOrder = 1;
    scene.add(dustCloudMesh);

    // Asynchronously load local real Mars albedo map; procedural texture stays as fallback.
    const textureLoader = new THREE.TextureLoader();
    let loadedAlbedoMap: THREE.Texture | null = null;

    textureLoader.load(
      MARS_ALBEDO_MAP_URL,
      (loadedMap) => {
        if (isDisposed) {
          loadedMap.dispose();
          return;
        }
        loadedAlbedoMap = loadedMap;
        loadedMap.colorSpace = THREE.SRGBColorSpace;
        loadedMap.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
        marsMaterial.map = loadedMap;
        marsMaterial.needsUpdate = true;
        setTextureStatus("loaded");
      },
      undefined,
      (err) => {
        console.warn("Local Mars albedo map failed to load. Keeping robust procedural map active.", err);
        if (isDisposed) return;
        setTextureStatus("failed");
      }
    );

    // 7. Atmospheric Fresnel rim
    const atmosGeometry = new THREE.SphereGeometry(2.06, 32, 32);
    const atmosMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(0xdf5d2c) },
        uIntensity: { value: 0.09 },
        uPower: { value: 2.4 },
      },
      vertexShader: `
        varying vec3 vWorldNormal;
        varying vec3 vViewDirection;

        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          vViewDirection = cameraPosition - worldPosition.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uIntensity;
        uniform float uPower;

        varying vec3 vWorldNormal;
        varying vec3 vViewDirection;

        void main() {
          float viewAngle = abs(dot(normalize(vWorldNormal), normalize(vViewDirection)));
          float rim = pow(1.0 - clamp(viewAngle, 0.0, 1.0), uPower);
          gl_FragColor = vec4(uColor * rim, rim * uIntensity);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    });
    const atmosMesh = new THREE.Mesh(atmosGeometry, atmosMaterial);
    scene.add(atmosMesh);

    const atmosBloomMaterial = atmosMaterial.clone();
    atmosBloomMaterial.uniforms.uIntensity.value = MARS_BLOOM_ATMOSPHERE_INTENSITY;
    const atmosBloomMesh = new THREE.Mesh(atmosGeometry, atmosBloomMaterial);
    bloomScene.add(atmosBloomMesh);

    // 8. Interactive Dust Particle System (Atmosphere feeling)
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

    // 9. Distant Deep Star Field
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

    // 10. Lighting Setup
    const sunLight = new THREE.DirectionalLight(0xfff4e6, 3.2);
    sunLight.position.set(6, 2, 4);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xffddcc, 3.2 * MARS_RIM_LIGHT_SCALE);
    rimLight.position.set(-5, 1, -3);
    scene.add(rimLight);

    const ambientLight = new THREE.AmbientLight(0x1a0f0d, 0.6 * MARS_AMBIENT_LIGHT_SCALE);
    scene.add(ambientLight);

    // 11. Mouse Interaction offsets
    let mouseX = 0;
    let mouseY = 0;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let hasMousePosition = false;
    let jerkX = 0;
    let jerkY = 0;
    let jerkRotX = 0;
    let jerkRotZ = 0;
    const handleMouseMove = (e: MouseEvent) => {
      if (reducedMotionRef.current) {
        hasMousePosition = false;
        return;
      }

      const normalizedX = (e.clientX / window.innerWidth) * 2 - 1;
      const normalizedY = (e.clientY / window.innerHeight) * 2 - 1;
      const nextMouseX = normalizedX * MARS_MOUSE_PARALLAX_OFFSET;
      const nextMouseY = -normalizedY * MARS_MOUSE_PARALLAX_OFFSET;

      if (hasMousePosition) {
        const deltaX = nextMouseX - lastMouseX;
        const deltaY = nextMouseY - lastMouseY;

        // Короткий импульс дает Марсу резкий рывок при движении мыши.
        jerkX = THREE.MathUtils.clamp(
          jerkX - deltaX * MARS_MOUSE_JERK_IMPULSE,
          -MARS_MOUSE_JERK_MAX_OFFSET,
          MARS_MOUSE_JERK_MAX_OFFSET
        );
        jerkY = THREE.MathUtils.clamp(
          jerkY - deltaY * MARS_MOUSE_JERK_IMPULSE,
          -MARS_MOUSE_JERK_MAX_OFFSET,
          MARS_MOUSE_JERK_MAX_OFFSET
        );
        jerkRotX = THREE.MathUtils.clamp(
          jerkRotX + deltaY * MARS_MOUSE_JERK_ROTATION,
          -MARS_MOUSE_JERK_MAX_ROTATION,
          MARS_MOUSE_JERK_MAX_ROTATION
        );
        jerkRotZ = THREE.MathUtils.clamp(
          jerkRotZ - deltaX * MARS_MOUSE_JERK_ROTATION,
          -MARS_MOUSE_JERK_MAX_ROTATION,
          MARS_MOUSE_JERK_MAX_ROTATION
        );
      }

      mouseX = nextMouseX;
      mouseY = nextMouseY;
      lastMouseX = nextMouseX;
      lastMouseY = nextMouseY;
      hasMousePosition = true;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // 12. Core Animation loop with dynamic transition interpolation (Lerping)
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

      const frameDelta = clock.getDelta();
      const elapsedTime = clock.elapsedTime;
      const motionReduced = reducedMotionRef.current;

      // Determine active target state relative to desktop vs mobile profile
      const stateSource = isMobileRef.current ? MOBILE_STATES : DESKTOP_STATES;
      const targetState = stateSource[activeSectionRef.current] || stateSource["hero"];

      // Smooth Lerp coefficients for cinematic easing
      const lerpFactor = motionReduced ? 0.015 : 0.045; // slightly slower transitions if requested

      // Linearly interpolate current values to target state values
      currentTransform.x += (targetState.x - currentTransform.x) * lerpFactor;
      currentTransform.y += (targetState.y - currentTransform.y) * lerpFactor;
      currentTransform.z += (targetState.z - currentTransform.z) * lerpFactor;
      currentTransform.scale += (targetState.scale - currentTransform.scale) * lerpFactor;
      currentTransform.tilt += (targetState.tilt - currentTransform.tilt) * lerpFactor;
      currentTransform.lightIntensity += (targetState.lightIntensity - currentTransform.lightIntensity) * lerpFactor;
      currentTransform.ambientIntensity += (targetState.ambientIntensity - currentTransform.ambientIntensity) * lerpFactor;

      // Calculate smooth target Y rotation representing base rotation offset + planetary spin
      const basePulseRotation = motionReduced ? elapsedTime * 0.02 : elapsedTime * 0.05;
      const targetRotY = THREE.MathUtils.degToRad(targetState.rotYOffset) + basePulseRotation;
      
      // Handle modular wrapping of rotation angle to prevent reverse rotation jank
      let diffRot = targetRotY - marsMesh.rotation.y;
      // Normalise diff to -PI to PI
      diffRot = Math.atan2(Math.sin(diffRot), Math.cos(diffRot));
      marsMesh.rotation.y += diffRot * lerpFactor;

      const activeMouseX = motionReduced ? 0 : mouseX;
      const activeMouseY = motionReduced ? 0 : mouseY;
      const activeJerkX = motionReduced ? 0 : jerkX;
      const activeJerkY = motionReduced ? 0 : jerkY;
      const activeJerkRotX = motionReduced ? 0 : jerkRotX;
      const activeJerkRotZ = motionReduced ? 0 : jerkRotZ;

      if (motionReduced) {
        jerkX = 0;
        jerkY = 0;
        jerkRotX = 0;
        jerkRotZ = 0;
      } else {
        jerkX *= MARS_MOUSE_JERK_DAMPING;
        jerkY *= MARS_MOUSE_JERK_DAMPING;
        jerkRotX *= MARS_MOUSE_JERK_DAMPING;
        jerkRotZ *= MARS_MOUSE_JERK_DAMPING;
      }

      // Apply interpolated positions to Mars mesh and atmos ring
      marsMesh.position.set(
        currentTransform.x + activeMouseX + activeJerkX,
        currentTransform.y + activeMouseY + activeJerkY,
        currentTransform.z
      );
      marsMesh.scale.setScalar(currentTransform.scale);
      
      // Tilting setting
      marsMesh.rotation.x = activeJerkRotX;
      marsMesh.rotation.z = THREE.MathUtils.degToRad(currentTransform.tilt) + activeJerkRotZ;

      dustCloudMesh.position.copy(marsMesh.position);
      dustCloudMesh.scale.setScalar(currentTransform.scale);
      dustCloudMesh.rotation.x = marsMesh.rotation.x;
      dustCloudMesh.rotation.z = marsMesh.rotation.z;
      const dustCloudTargetRotY = motionReduced
        ? marsMesh.rotation.y
        : THREE.MathUtils.degToRad(targetState.rotYOffset + 11) + elapsedTime * MARS_DUST_CLOUD_SPIN;
      let dustCloudDiffRot = dustCloudTargetRotY - dustCloudMesh.rotation.y;
      dustCloudDiffRot = Math.atan2(Math.sin(dustCloudDiffRot), Math.cos(dustCloudDiffRot));
      dustCloudMesh.rotation.y += dustCloudDiffRot * (motionReduced ? lerpFactor : lerpFactor * 0.7);

      atmosMesh.position.copy(marsMesh.position);
      atmosMesh.scale.setScalar(currentTransform.scale);
      atmosBloomMesh.position.copy(marsMesh.position);
      atmosBloomMesh.scale.setScalar(currentTransform.scale);

      // Section атмосферы меняет uniforms без пересоздания shader material.
      atmosMaterial.uniforms.uColor.value.setHex(targetState.rimLightColor);
      atmosMaterial.uniforms.uIntensity.value = currentTransform.lightIntensity * MARS_ATMOSPHERE_INTENSITY_SCALE;
      atmosBloomMaterial.uniforms.uColor.value.setHex(targetState.rimLightColor);
      atmosBloomMaterial.uniforms.uIntensity.value = MARS_BLOOM_ATMOSPHERE_INTENSITY;

      // Interpolate illumination values
      sunLight.intensity = currentTransform.lightIntensity;
      rimLight.color.setHex(targetState.rimLightColor);
      rimLight.intensity = currentTransform.lightIntensity * MARS_RIM_LIGHT_SCALE;
      ambientLight.intensity = currentTransform.ambientIntensity * MARS_AMBIENT_LIGHT_SCALE;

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

      const postprocessingEnabled = !motionReduced && !isMobileRef.current;
      if (postprocessingEnabled) {
        bloomComposer.render(frameDelta);
        bloomCompositePass.uniforms.uBloomTexture.value = bloomComposer.renderTarget2.texture;
        subtlePostPass.uniforms.uTime.value = elapsedTime;
        composer.render(frameDelta);
      } else {
        renderer.render(scene, camera);
      }
    };

    animate();

    // 13. Handles custom resizing
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const entry = entries[0];
      const newWidth = Math.floor(entry.contentRect.width);
      const newHeight = Math.floor(entry.contentRect.height);

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(getMarsRendererPixelRatio(isMobileRef.current));
      composer.setPixelRatio(Math.min(window.devicePixelRatio, MARS_POSTPROCESSING_MAX_PIXEL_RATIO));
      composer.setSize(newWidth, newHeight);
      bloomComposer.setPixelRatio(Math.min(window.devicePixelRatio, MARS_POSTPROCESSING_MAX_PIXEL_RATIO));
      bloomComposer.setSize(newWidth, newHeight);
      bloomCompositePass.uniforms.uBloomTexture.value = bloomComposer.renderTarget2.texture;
      subtlePostPass.uniforms.uResolution.value.set(newWidth, newHeight);
    });

    resizeObserver.observe(containerRef.current);

    let isCleanedUp = false;
    return () => {
      if (isCleanedUp) return;
      isCleanedUp = true;
      isDisposed = true;
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);

      sphereGeometry.dispose();
      marsMaterial.dispose();
      marsTexture.dispose();
      marsElevationMap.dispose();
      marsNormalMap.dispose();
      dustCloudGeometry.dispose();
      dustCloudMaterial.dispose();
      dustCloudTexture.dispose();
      atmosGeometry.dispose();
      atmosMaterial.dispose();
      atmosBloomMaterial.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      starsBufferGeometry.dispose();
      starsMaterial.dispose();
      bloomPass.dispose();
      bloomCompositePass.dispose();
      subtlePostPass.dispose();
      outputPass.dispose();
      bloomComposer.dispose();
      composer.dispose();
      loadedAlbedoMap?.dispose();
      renderer.dispose();
    };
  }, []);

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
            textureStatus === "loaded" ? "LOCAL 4K MARS ALBEDO (SSS_CC_BY_4)" :
            textureStatus === "failed" ? "PROCEDURAL HIGHLAND FALLBACK (SOL_BASE)" : "ACQUIRING TELESCOPIC RASTER FEED..."
          }
        </span>
      </div>
    </div>
  );
}
