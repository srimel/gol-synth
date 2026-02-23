/**
 * Generates PWA icon PNGs using only Node.js built-ins (zlib for deflate).
 * Outputs: public/icons/icon-192.png, icon-512.png, apple-touch-icon.png
 *
 * Design: dark background (#0a0a0a) with green (#00ff88) cells arranged in
 * a classic GOL glider pattern, scaled to fill each icon size.
 */

import zlib from 'node:zlib';
import fs   from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(import.meta.url), '../../');

// ── CRC-32 ────────────────────────────────────────────────────────────────────

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[i] = c;
  }
  return t;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (const b of buf) crc = CRC_TABLE[(crc ^ b) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

// ── PNG chunk helpers ─────────────────────────────────────────────────────────

function pngChunk(type, data) {
  const typeBytes = Buffer.from(type, 'ascii');
  const lenBuf    = Buffer.allocUnsafe(4);
  const crcBuf    = Buffer.allocUnsafe(4);
  lenBuf.writeUInt32BE(data.length, 0);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBytes, data])), 0);
  return Buffer.concat([lenBuf, typeBytes, data, crcBuf]);
}

const PNG_SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function makePNG(size, drawPixel) {
  // IHDR
  const ihdr = Buffer.allocUnsafe(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8]  = 8; // bit depth
  ihdr[9]  = 2; // color type: RGB
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  // Raw pixel data: one filter byte (0) per row then RGB triples
  const raw = Buffer.allocUnsafe(size * (1 + size * 3));
  let offset = 0;
  for (let y = 0; y < size; y++) {
    raw[offset++] = 0; // filter: none
    for (let x = 0; x < size; x++) {
      const [r, g, b] = drawPixel(x, y, size);
      raw[offset++] = r;
      raw[offset++] = g;
      raw[offset++] = b;
    }
  }

  const idat = zlib.deflateSync(raw, { level: 9 });

  return Buffer.concat([
    PNG_SIG,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

// ── Icon design ───────────────────────────────────────────────────────────────

const BG   = [10, 10, 10];       // #0a0a0a
const CELL = [0, 255, 136];      // #00ff88

/**
 * Classic glider (5-cell pattern) arranged on a virtual grid.
 * Grid is 7×7 cells; cell occupies (cellPx) pixels with (gap) px gaps.
 * The glider sits in the center 5×5 portion.
 *
 *   . X . . .
 *   . . X . .
 *   X X X . .
 *   . . . . .
 *   . . . . .
 *
 * But we'll scale it and add a subtle outer ring of sparse cells for depth.
 */

// Glider live cells (col, row) in a 5×5 sub-grid
const GLIDER = new Set([
  '1,0', '2,1', '0,2', '1,2', '2,2',
]);

// Extra ambient cells scattered around to fill the icon (optional ring)
const AMBIENT = new Set([
  '0,4', '4,0', '4,4', '2,4', '4,2',
]);

function drawPixel(x, y, size) {
  // Layout: 7×7 logical cells centred in the icon with equal margins.
  const COLS    = 7;
  const ROWS    = 7;
  const margin  = Math.round(size * 0.08);         // 8% border
  const inner   = size - margin * 2;
  const cellPx  = Math.floor(inner / COLS);
  const gap     = Math.max(1, Math.round(cellPx * 0.12));
  const filled  = cellPx - gap;

  // Offset so the grid is visually centred
  const gridW   = COLS * cellPx;
  const gridH   = ROWS * cellPx;
  const offX    = Math.round((size - gridW) / 2);
  const offY    = Math.round((size - gridH) / 2);

  const lx = x - offX;
  const ly = y - offY;

  if (lx < 0 || ly < 0 || lx >= gridW || ly >= gridH) return BG;

  const col     = Math.floor(lx / cellPx);
  const row     = Math.floor(ly / cellPx);
  const cellX   = lx % cellPx;
  const cellY   = ly % cellPx;

  if (cellX >= filled || cellY >= filled) return BG; // gap between cells

  const key = `${col},${row}`;
  if (GLIDER.has(key))  return CELL;
  if (AMBIENT.has(key)) {
    // Dimmer green for ambient cells
    return [0, 120, 65];
  }
  return BG;
}

// ── Generate files ────────────────────────────────────────────────────────────

const ICONS = [
  { name: 'icon-192.png',        size: 192 },
  { name: 'icon-512.png',        size: 512 },
  { name: 'apple-touch-icon.png', size: 180 },
];

const outDir = path.join(ROOT, 'public', 'icons');
fs.mkdirSync(outDir, { recursive: true });

for (const { name, size } of ICONS) {
  const png  = makePNG(size, drawPixel);
  const dest = path.join(outDir, name);
  fs.writeFileSync(dest, png);
  console.log(`✓ ${dest}  (${png.length} bytes)`);
}
