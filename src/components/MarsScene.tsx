/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface MarsSceneProps {
  className?: string;
  interactive?: boolean;
}

export function MarsScene({ className = "", interactive = true }: MarsSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Read developer preference for reduced motion
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth || 400;
    const height = containerRef.current.clientHeight || 400;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);

    // 4. Procedural Textures
    const textureCanvas = document.createElement("canvas");
    textureCanvas.width = 1024;
    textureCanvas.height = 512;
    const ctx = textureCanvas.getContext("2d")!;
    
    // Fill base Mars terracotta-crimson
    ctx.fillStyle = "#a83e0c";
    ctx.fillRect(0, 0, textureCanvas.width, textureCanvas.height);
    
    // Generate dark iron-oxide volcanic plains (such as Syrtis Major, Acidalia Planitia)
    const darkRegions = [
      { x: 300, y: 300, r: 180 },
      { x: 750, y: 220, r: 140 },
      { x: 450, y: 400, r: 110 },
      { x: 150, y: 150, r: 120 },
      { x: 900, y: 350, r: 130 }
    ];
    darkRegions.forEach(reg => {
      const grad = ctx.createRadialGradient(reg.x, reg.y, 0, reg.x, reg.y, reg.r);
      grad.addColorStop(0, "rgba(54, 18, 5, 0.8)");
      grad.addColorStop(0.5, "rgba(74, 25, 7, 0.4)");
      grad.addColorStop(1, "rgba(168, 62, 12, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(reg.x, reg.y, reg.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Polar ice caps (North: CO2 & Water Ice, South: CO2 ice)
    // North pole cap (top of the texture)
    const northCap = ctx.createLinearGradient(0, 0, 0, 35);
    northCap.addColorStop(0, "rgba(255, 255, 255, 1.0)");
    northCap.addColorStop(0.7, "rgba(250, 235, 230, 0.9)");
    northCap.addColorStop(1, "rgba(168, 62, 12, 0)");
    ctx.fillStyle = northCap;
    ctx.fillRect(0, 0, textureCanvas.width, 35);

    // South pole cap (bottom of the texture)
    const southCap = ctx.createLinearGradient(0, textureCanvas.height - 35, 0, textureCanvas.height);
    southCap.addColorStop(0, "rgba(168, 62, 12, 0)");
    southCap.addColorStop(0.3, "rgba(250, 235, 230, 0.9)");
    southCap.addColorStop(1, "rgba(255, 255, 255, 1.0)");
    ctx.fillStyle = southCap;
    ctx.fillRect(0, textureCanvas.height - 35, textureCanvas.width, 35);

    // Add crater ring noise and lighter sandy dune deserts
    for (let i = 0; i < 15; i++) {
      const x = Math.random() * textureCanvas.width;
      const y = 80 + Math.random() * (textureCanvas.height - 160);
      const r = 40 + Math.random() * 80;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, "rgba(224, 115, 61, 0.45)"); // lighter sand/dust dunes
      grad.addColorStop(1, "rgba(168, 62, 12, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const marsTexture = new THREE.CanvasTexture(textureCanvas);

    // Bump Map Canvas
    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = 1024;
    bumpCanvas.height = 512;
    const bumpCtx = bumpCanvas.getContext("2d")!;
    bumpCtx.fillStyle = "#808080"; // neutral elevation
    bumpCtx.fillRect(0, 0, bumpCanvas.width, bumpCanvas.height);

    // Draw mountains and canyons (white is high, dark is low)
    // Olympus Mons elevation spike
    const olympusX = (226.2 / 360) * bumpCanvas.width;
    const olympusY = (1.0 - (18.65 + 90) / 180) * bumpCanvas.height;
    const olympusGrad = bumpCtx.createRadialGradient(olympusX, olympusY, 0, olympusX, olympusY, 30);
    olympusGrad.addColorStop(0, "rgba(255, 255, 255, 0.8)"); // Extremely high
    olympusGrad.addColorStop(0.3, "rgba(200, 200, 200, 0.5)");
    olympusGrad.addColorStop(1, "rgba(128, 128, 128, 0)");
    bumpCtx.fillStyle = olympusGrad;
    bumpCtx.beginPath();
    bumpCtx.arc(olympusX, olympusY, 30, 0, Math.PI * 2);
    bumpCtx.fill();

    // Valles Marineris canyon cut (dark trench near equator)
    const canyonStartX = (260 / 360) * bumpCanvas.width;
    const canyonEndX = (310 / 360) * bumpCanvas.width;
    const canyonY = (1.0 - (-13.9 + 90) / 180) * bumpCanvas.height;
    bumpCtx.strokeStyle = "rgba(20, 20, 20, 0.6)"; // Deep trench
    bumpCtx.lineWidth = 12;
    bumpCtx.lineCap = "round";
    bumpCtx.beginPath();
    bumpCtx.moveTo(canyonStartX, canyonY);
    bumpCtx.lineTo(canyonEndX, canyonY);
    bumpCtx.stroke();

    // Add general rocky noise texture
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * bumpCanvas.width;
      const y = Math.random() * bumpCanvas.height;
      const r = 20 + Math.random() * 60;
      const isHigh = Math.random() > 0.4;
      const grad = bumpCtx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, isHigh ? "rgba(200, 200, 200, 0.35)" : "rgba(40, 40, 40, 0.35)");
      grad.addColorStop(1, "rgba(128, 128, 128, 0)");
      bumpCtx.fillStyle = grad;
      bumpCtx.beginPath();
      bumpCtx.arc(x, y, r, 0, Math.PI * 2);
      bumpCtx.fill();
    }

    const marsBumpMap = new THREE.CanvasTexture(bumpCanvas);

    // 5. Create Mars Globe Mesh
    const sphereGeometry = new THREE.SphereGeometry(2, 64, 64);
    const marsMaterial = new THREE.MeshStandardMaterial({
      map: marsTexture,
      bumpMap: marsBumpMap,
      bumpScale: 0.08,
      roughness: 0.9,
      metalness: 0.05,
    });

    const marsMesh = new THREE.Mesh(sphereGeometry, marsMaterial);
    // Tilted rotational axis (similar to real Mars axial tilt of 25.19 degrees)
    marsMesh.rotation.z = THREE.MathUtils.degToRad(25.19);
    scene.add(marsMesh);

    // 6. Atmosphere Glow Shield (outer transparent sphere with subtle orange/blue rim)
    const atmosGeometry = new THREE.SphereGeometry(2.07, 32, 32);
    const atmosMaterial = new THREE.MeshBasicMaterial({
      color: 0xdf5d2c,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
    });
    const atmosMesh = new THREE.Mesh(atmosGeometry, atmosMaterial);
    scene.add(atmosMesh);

    // 7. Core Lights
    // Primary Solar Light (Directional, intense, warm white)
    const sunLight = new THREE.DirectionalLight(0xffedd5, 2.5);
    sunLight.position.set(5, 2, 4);
    scene.add(sunLight);

    // Back atmospheric rim light (helps outline the shaded crescent)
    const rimLight = new THREE.DirectionalLight(0xe0733d, 0.8);
    rimLight.position.set(-6, -1, -4);
    scene.add(rimLight);

    // Soft dusty ambient light reflecting off red regolith dust particles
    const ambientLight = new THREE.AmbientLight(0x3d170c, 0.6);
    scene.add(ambientLight);

    // 8. Background Star Field
    const starsBufferGeometry = new THREE.BufferGeometry();
    const starsCount = 400;
    const starsPositions = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i += 3) {
      // Place randomly outside Mars
      const r = 10 + Math.random() * 15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      starsPositions[i] = r * Math.sin(phi) * Math.cos(theta);
      starsPositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      starsPositions[i + 2] = r * Math.cos(phi);
    }
    starsBufferGeometry.setAttribute("position", new THREE.BufferAttribute(starsPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.03,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    });
    const starsPoints = new THREE.Points(starsBufferGeometry, starsMaterial);
    scene.add(starsPoints);

    // 9. Moon Orbit Ring Lines (Phobos and Deimos)
    // Phobos (closer, faster orbit)
    const phobosOrbitGeometry = new THREE.BufferGeometry();
    const phobosOrbitPoints: number[] = [];
    const phobosRadius = 2.8;
    for (let i = 0; i <= 64; i++) {
      const angle = (i / 64) * Math.PI * 2;
      phobosOrbitPoints.push(phobosRadius * Math.cos(angle), -0.2 * Math.cos(angle), phobosRadius * Math.sin(angle));
    }
    phobosOrbitGeometry.setAttribute("position", new THREE.Float32BufferAttribute(phobosOrbitPoints, 3));
    const phobosOrbitLine = new THREE.Line(
      phobosOrbitGeometry,
      new THREE.LineBasicMaterial({ color: 0xe0733d, transparent: true, opacity: 0.16 })
    );
    scene.add(phobosOrbitLine);

    // Deimos (further, slower orbit)
    const deimosOrbitGeometry = new THREE.BufferGeometry();
    const deimosOrbitPoints: number[] = [];
    const deimosRadius = 3.8;
    for (let i = 0; i <= 64; i++) {
      const angle = (i / 64) * Math.PI * 2;
      deimosOrbitPoints.push(deimosRadius * Math.cos(angle), 0.3 * Math.sin(angle), deimosRadius * Math.sin(angle));
    }
    deimosOrbitGeometry.setAttribute("position", new THREE.Float32BufferAttribute(deimosOrbitPoints, 3));
    const deimosOrbitLine = new THREE.Line(
      deimosOrbitGeometry,
      new THREE.LineBasicMaterial({ color: 0x9333ea, transparent: true, opacity: 0.12 })
    );
    scene.add(deimosOrbitLine);

    // Adding tiny visual dots for the Moons themselves
    const moonGeo = new THREE.SphereGeometry(0.04, 8, 8);
    const phobosMat = new THREE.MeshBasicMaterial({ color: 0xdf8c68 });
    const phobosMesh = new THREE.Mesh(moonGeo, phobosMat);
    scene.add(phobosMesh);

    const deimosGeo = new THREE.SphereGeometry(0.03, 8, 8);
    const deimosMat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
    const deimosMesh = new THREE.Mesh(deimosGeo, deimosMat);
    scene.add(deimosMesh);

    // Mouse Tracking for dynamic shifting (cinematic interaction)
    let targetX = 0;
    let targetY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const normY = (e.clientY / window.innerHeight) * 2 - 1;
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      targetX = normX * 0.4;
      targetY = normY * 0.4;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Scroll Tracking to shift planet vertically
    let currentScrollY = 0;
    const handleScroll = () => {
      currentScrollY = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll);

    // 10. Animation Loop
    let animationFrameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const delta = clock.getDelta();

      // Check reduced motion state
      const rotationSpeed = reducedMotion ? 0.005 : 0.03; // Extremely slow if reduced motion is requested
      
      // Rotate Mars around tilted axis
      marsMesh.rotation.y += rotationSpeed * 0.2;

      // Animate Phobos Moon on its orbit
      const phobosAngle = elapsedTime * 0.6;
      phobosMesh.position.set(
        phobosRadius * Math.cos(phobosAngle),
        -0.2 * Math.cos(phobosAngle),
        phobosRadius * Math.sin(phobosAngle)
      );

      // Animate Deimos Moon on its orbit
      const deimosAngle = elapsedTime * 0.2 + 2.0; // Phase shift
      deimosMesh.position.set(
        deimosRadius * Math.cos(deimosAngle),
        0.3 * Math.sin(deimosAngle),
        deimosRadius * Math.sin(deimosAngle)
      );

      // Parallax mouse follow + scroll offset
      const scrollOffset = (currentScrollY / window.innerHeight) * -0.6;
      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (targetY + scrollOffset - camera.position.y) * 0.05;
      
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // 11. Handles responsive updates via ResizeObserver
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

    // Cleanup resources
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      
      // Dipose geometries & materials
      sphereGeometry.dispose();
      marsMaterial.dispose();
      marsTexture.dispose();
      marsBumpMap.dispose();
      atmosGeometry.dispose();
      atmosMaterial.dispose();
      starsBufferGeometry.dispose();
      starsMaterial.dispose();
      phobosOrbitGeometry.dispose();
      deimosOrbitGeometry.dispose();
      moonGeo.dispose();
      phobosMat.dispose();
      deimosGeo.dispose();
      deimosMat.dispose();
    };
  }, [reducedMotion, interactive]);

  return (
    <div ref={containerRef} className={`relative w-full h-full select-none ${className}`}>
      {/* Absolute canvas centered */}
      <canvas ref={canvasRef} className="w-full h-full block touch-none outline-hidden" />
      
      {/* Subtle overlay indicating the procedural rendering coordinates */}
      <div className="absolute bottom-4 right-4 text-[9px] font-mono font-medium tracking-widest text-stone-600 uppercase pointer-events-none">
        RENDERER // PROCEDURAL_MAPPING_24_6_SOL
      </div>
    </div>
  );
}
