import * as THREE from "three";

/**
 * Generates an in-memory brushed metal roughness/bump CanvasTexture
 * so chrome and titanium surfaces catch anisotropic studio streaks
 * without external image dependencies.
 */
export function createBrushedMetalTexture(seed = 1): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#888888";
  ctx.fillRect(0, 0, size, size);

  let state = seed * 9301 + 49297;
  const rand = () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };

  for (let y = 0; y < size; y++) {
    const shade = Math.floor(110 + rand() * 52);
    const alpha = 0.22 + rand() * 0.25;
    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${alpha})`;
    ctx.fillRect(0, y, size, 1);
  }

  for (let i = 0; i < 180; i++) {
    const y = Math.floor(rand() * size);
    const x = Math.floor(rand() * size);
    const w = 32 + rand() * 140;
    const bright = rand() > 0.5 ? 210 : 75;
    ctx.fillStyle = `rgba(${bright}, ${bright}, ${bright}, 0.16)`;
    ctx.fillRect(x, y, w, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 2);
  texture.needsUpdate = true;
  return texture;
}
