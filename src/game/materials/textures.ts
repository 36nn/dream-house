import * as THREE from 'three';
import { MaterialDef } from '../../types/game';

const textureCache = new Map<string, THREE.CanvasTexture>();

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function adjustHex(hex: string, delta: number): string {
  const [r, g, b] = hexToRgb(hex);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return `rgb(${clamp(r + delta)}, ${clamp(g + delta)}, ${clamp(b + delta)})`;
}

export function getProceduralTexture(
  pattern: MaterialDef['pattern'],
  baseColor: string,
  repeatX = 2,
  repeatY = 2
): THREE.CanvasTexture | null {
  if (!pattern || pattern === 'solid') return null;

  const key = `${pattern}|${baseColor}|${repeatX.toFixed(2)}|${repeatY.toFixed(2)}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.scale(2, 2);
  const drawSize = 256;

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, drawSize, drawSize);

  if (pattern === 'herringbone') {
    const step = 32;
    const darker = adjustHex(baseColor, -18);
    const lighter = adjustHex(baseColor, 10);
    const seam = adjustHex(baseColor, -34);
    for (let y = -step; y < drawSize + step; y += step) {
      for (let x = -step; x < drawSize + step; x += step) {
        const alt = ((x / step) + (y / step)) % 2 === 0;
        ctx.fillStyle = alt ? lighter : darker;
        ctx.fillRect(x, y, step, step / 2);
        ctx.fillStyle = alt ? darker : baseColor;
        ctx.fillRect(x, y + step / 2, step / 2, step / 2);
        ctx.strokeStyle = seam;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x + 0.5, y + 0.5, step - 1, step / 2 - 1);
      }
    }
  } else if (pattern === 'planks') {
    const plankH = 32;
    const seam = adjustHex(baseColor, -28);
    for (let row = 0; row < drawSize / plankH; row++) {
      const y = row * plankH;
      const shade = (row % 3 - 1) * 9;
      ctx.fillStyle = adjustHex(baseColor, shade);
      ctx.fillRect(0, y, drawSize, plankH);
      ctx.strokeStyle = seam;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(drawSize, y);
      ctx.stroke();
      const jointX = ((row * 97) % drawSize);
      ctx.beginPath();
      ctx.moveTo(jointX, y);
      ctx.lineTo(jointX, y + plankH);
      ctx.stroke();
    }
  } else if (pattern === 'wallpaper_scallop') {
    const lineCol = adjustHex(baseColor, -22);
    const softHighlight = adjustHex(baseColor, 10);
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 2.5;
    const r = 32;
    for (let row = 0; row <= drawSize / r + 1; row++) {
      for (let col = -1; col <= drawSize / (r * 2) + 1; col++) {
        const cx = col * r * 2 + (row % 2 === 0 ? 0 : r);
        const cy = row * r;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI, false);
        ctx.stroke();
        ctx.strokeStyle = softHighlight;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 6, 0.15 * Math.PI, 0.85 * Math.PI, false);
        ctx.stroke();
        ctx.strokeStyle = lineCol;
        ctx.lineWidth = 2.5;
      }
    }
  } else if (pattern === 'wallpaper_stripe') {
    ctx.fillStyle = adjustHex(baseColor, -14);
    for (let x = 0; x < drawSize; x += 32) {
      ctx.fillRect(x, 0, 14, drawSize);
    }
  } else if (pattern === 'brick') {
    const brickH = 24;
    const brickW = 64;
    const mortar = adjustHex(baseColor, 42);
    ctx.fillStyle = mortar;
    ctx.fillRect(0, 0, drawSize, drawSize);
    for (let row = 0; row < drawSize / brickH + 1; row++) {
      const offset = row % 2 === 0 ? 0 : brickW / 2;
      for (let col = -1; col < drawSize / brickW + 1; col++) {
        const shade = ((row * 7 + col * 13) % 5 - 2) * 8;
        ctx.fillStyle = adjustHex(baseColor, shade);
        ctx.fillRect(col * brickW + offset + 2, row * brickH + 2, brickW - 4, brickH - 4);
      }
    }
  } else if (pattern === 'tile') {
    const tileS = 64;
    ctx.strokeStyle = adjustHex(baseColor, -24);
    ctx.lineWidth = 2.5;
    for (let x = 0; x <= drawSize; x += tileS) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, drawSize);
      ctx.stroke();
    }
    for (let y = 0; y <= drawSize; y += tileS) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(drawSize, y);
      ctx.stroke();
    }
  } else if (pattern === 'terrazzo') {
    const speckles = [
      adjustHex(baseColor, -35),
      '#C88766',
      '#7C9A86',
      '#D9B87A',
      '#8A8580',
    ];
    for (let i = 0; i < 140; i++) {
      const sx = (i * 73) % drawSize;
      const sy = (i * 139) % drawSize;
      const rad = 2 + (i % 5);
      ctx.fillStyle = speckles[i % speckles.length];
      ctx.beginPath();
      ctx.ellipse(sx, sy, rad, rad * 0.7, (i * 0.7) % Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (pattern === 'fabric') {
    ctx.fillStyle = adjustHex(baseColor, -10);
    for (let y = 0; y < drawSize; y += 6) {
      ctx.fillRect(0, y, drawSize, 1.5);
    }
    ctx.fillStyle = adjustHex(baseColor, 8);
    for (let x = 0; x < drawSize; x += 6) {
      ctx.fillRect(x, 0, 1.5, drawSize);
    }
  } else if (pattern === 'stone') {
    for (let i = 0; i < 80; i++) {
      const sx = (i * 53) % drawSize;
      const sy = (i * 97) % drawSize;
      const rw = 16 + (i % 24);
      const rh = 12 + (i % 18);
      ctx.fillStyle = adjustHex(baseColor, ((i % 3) - 1) * 10);
      ctx.fillRect(sx, sy, rw, rh);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;

  textureCache.set(key, tex);
  return tex;
}
