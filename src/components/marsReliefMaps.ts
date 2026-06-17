/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as THREE from "three";

const MAP_WIDTH = 1024;
const MAP_HEIGHT = 512;
const NORMAL_STRENGTH = 7.5;

type LandmarkPoint = { lon: number; lat: number };

interface ReliefTextureSet { elevationMap: THREE.CanvasTexture; normalMap: THREE.CanvasTexture }

function createSeededRandom(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let next = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function toCanvasPoint(point: LandmarkPoint) {
  return {
    x: (point.lon / 360) * MAP_WIDTH,
    y: (1 - (point.lat + 90) / 180) * MAP_HEIGHT,
  };
}

function drawRadial(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, stops: Array<[number, string]>) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  stops.forEach(([offset, color]) => gradient.addColorStop(offset, color));
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function strokeCanyon(ctx: CanvasRenderingContext2D, start: LandmarkPoint, end: LandmarkPoint, controlOffsetY: number, width: number, color: string) {
  const startPoint = toCanvasPoint(start);
  const endPoint = toCanvasPoint(end);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(startPoint.x, startPoint.y);
  ctx.bezierCurveTo(
    startPoint.x + (endPoint.x - startPoint.x) * 0.32,
    startPoint.y + controlOffsetY,
    startPoint.x + (endPoint.x - startPoint.x) * 0.68,
    endPoint.y - controlOffsetY,
    endPoint.x,
    endPoint.y,
  );
  ctx.stroke();
}

function createElevationCanvas() {
  const elevationCanvas = document.createElement("canvas");
  elevationCanvas.width = MAP_WIDTH;
  elevationCanvas.height = MAP_HEIGHT;
  const ctx = elevationCanvas.getContext("2d")!;
  const random = createSeededRandom(24624);

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, MAP_WIDTH, MAP_HEIGHT);

  const latGradient = ctx.createLinearGradient(0, 0, 0, MAP_HEIGHT);
  latGradient.addColorStop(0, "rgba(142, 142, 142, 0.28)");
  latGradient.addColorStop(0.48, "rgba(128, 128, 128, 0)");
  latGradient.addColorStop(1, "rgba(104, 104, 104, 0.22)");
  ctx.fillStyle = latGradient;
  ctx.fillRect(0, 0, MAP_WIDTH, MAP_HEIGHT);

  for (let i = 0; i < 24; i++) {
    const x = random() * MAP_WIDTH;
    const y = 54 + random() * (MAP_HEIGHT - 108);
    const radius = 34 + random() * 88;
    const isHighland = random() > 0.48;
    drawRadial(ctx, x, y, radius, [[0, isHighland ? "rgba(176, 176, 176, 0.34)" : "rgba(72, 72, 72, 0.24)"], [1, "rgba(128, 128, 128, 0)"]]);
  }

  for (let i = 0; i < 130; i++) {
    const x = random() * MAP_WIDTH;
    const y = 34 + random() * (MAP_HEIGHT - 68);
    const radius = 5 + random() * 20;
    drawRadial(ctx, x, y, radius, [
      [0, "rgba(62, 62, 62, 0.22)"],
      [0.58, "rgba(208, 208, 208, 0.42)"],
      [1, "rgba(128, 128, 128, 0)"],
    ]);
  }

  const olympus = toCanvasPoint({ lon: 226.2, lat: 18.65 });
  drawRadial(ctx, olympus.x, olympus.y, 56, [
    [0, "rgba(238, 238, 238, 0.86)"],
    [0.42, "rgba(198, 198, 198, 0.55)"],
    [1, "rgba(128, 128, 128, 0)"],
  ]);
  drawRadial(ctx, olympus.x, olympus.y, 13, [
    [0, "rgba(68, 68, 68, 0.44)"],
    [0.62, "rgba(232, 232, 232, 0.34)"],
    [1, "rgba(128, 128, 128, 0)"],
  ]);

  [{ lon: 255.4, lat: 11.2 }, { lon: 247.0, lat: 0.8 }, { lon: 239.0, lat: -8.4 }].forEach((point) => {
    const { x, y } = toCanvasPoint(point);
    drawRadial(ctx, x, y, 30, [
      [0, "rgba(224, 224, 224, 0.72)"],
      [0.44, "rgba(180, 180, 180, 0.44)"],
      [1, "rgba(128, 128, 128, 0)"],
    ]);
  });

  strokeCanyon(ctx, { lon: 257, lat: -8 }, { lon: 312, lat: -14 }, -18, 25, "rgba(34, 34, 34, 0.9)");
  strokeCanyon(ctx, { lon: 257, lat: -8 }, { lon: 312, lat: -14 }, -18, 34, "rgba(52, 52, 52, 0.36)");
  strokeCanyon(ctx, { lon: 262, lat: -4 }, { lon: 304, lat: -10 }, 16, 6, "rgba(220, 220, 220, 0.34)");
  strokeCanyon(ctx, { lon: 268, lat: -15 }, { lon: 298, lat: -18 }, -10, 5, "rgba(216, 216, 216, 0.28)");

  const imageData = ctx.getImageData(0, 0, MAP_WIDTH, MAP_HEIGHT);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const grain = Math.round((random() - 0.5) * 14);
    data[i] = Math.max(0, Math.min(255, data[i] + grain));
    data[i + 1] = data[i];
    data[i + 2] = data[i];
  }
  ctx.putImageData(imageData, 0, 0);

  return elevationCanvas;
}

function createNormalCanvas(elevationCanvas: HTMLCanvasElement) {
  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = elevationCanvas.width;
  normalCanvas.height = elevationCanvas.height;

  const elevationContext = elevationCanvas.getContext("2d")!;
  const normalContext = normalCanvas.getContext("2d")!;
  const width = elevationCanvas.width;
  const height = elevationCanvas.height;
  const elevationData = elevationContext.getImageData(0, 0, width, height).data;
  const normalImage = normalContext.createImageData(width, height);
  const normalData = normalImage.data;

  const heightAt = (x: number, y: number) => {
    const wrappedX = (x + width) % width;
    const clampedY = Math.max(0, Math.min(height - 1, y));
    return elevationData[(clampedY * width + wrappedX) * 4] / 255;
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const left = heightAt(x - 1, y);
      const right = heightAt(x + 1, y);
      const up = heightAt(x, y - 1);
      const down = heightAt(x, y + 1);
      const nx = (left - right) * NORMAL_STRENGTH;
      const ny = (up - down) * NORMAL_STRENGTH;
      const nz = 1;
      const length = Math.hypot(nx, ny, nz) || 1;
      const offset = (y * width + x) * 4;

      normalData[offset] = ((nx / length) * 0.5 + 0.5) * 255;
      normalData[offset + 1] = ((ny / length) * 0.5 + 0.5) * 255;
      normalData[offset + 2] = ((nz / length) * 0.5 + 0.5) * 255;
      normalData[offset + 3] = 255;
    }
  }

  normalContext.putImageData(normalImage, 0, 0);
  return normalCanvas;
}

function configureReliefTexture(texture: THREE.CanvasTexture) {
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

export function createMarsReliefMaps(): ReliefTextureSet {
  const elevationCanvas = createElevationCanvas();
  const normalCanvas = createNormalCanvas(elevationCanvas);

  return {
    elevationMap: configureReliefTexture(new THREE.CanvasTexture(elevationCanvas)),
    normalMap: configureReliefTexture(new THREE.CanvasTexture(normalCanvas)),
  };
}
