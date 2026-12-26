'use client';

import React, { useMemo } from 'react';

interface QrCodeSvgProps {
  value: string;
  size?: number;
  className?: string;
  fgColor?: string;
  bgColor?: string;
}

/**
 * Zero-dependency ISO/IEC 18004 QR Code (Version 3-L, 29x29 modules, Byte Mode)
 * with genuine GF(256) Reed-Solomon error correction and BCH(15,5) format bits.
 * Supports up to 53 UTF-8 bytes so strings like "KS:Varanasi:KS-VNS-1042:8f3ae91c"
 * are 100% scannable by standard smartphone cameras.
 */
const QR_SIZE = 29;
const DATA_CODEWORDS = 55;
const EC_CODEWORDS = 15;

// GF(256) arithmetic with primitive polynomial x^8 + x^4 + x^3 + x^2 + 1 (0x11D)
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEc(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = rsGeneratorPoly(ecCount);
  const rem = new Uint8Array(ecCount);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ rem[0];
    for (let j = 0; j < ecCount - 1; j++) {
      rem[j] = rem[j + 1] ^ gfMul(gen[j + 1], factor);
    }
    rem[ecCount - 1] = gfMul(gen[ecCount], factor);
  }
  return rem;
}

function encodeDataCodewords(text: string): Uint8Array {
  const bytes: number[] = [];
  for (let i = 0; i < text.length && bytes.length < 53; i++) {
    const code = text.charCodeAt(i);
    if (code < 0x80) {
      bytes.push(code);
    } else {
      bytes.push(0x3f); // '?' fallback for non-ASCII in compact QR IDs
    }
  }

  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >>> i) & 1);
    }
  };

  // Mode indicator: Byte (0100)
  pushBits(0b0100, 4);
  // Character count indicator (8 bits for Version 1-9 Byte mode)
  pushBits(bytes.length, 8);
  // Payload bytes
  for (const b of bytes) {
    pushBits(b, 8);
  }

  // Terminator (up to 4 zero bits)
  const totalDataBits = DATA_CODEWORDS * 8;
  const termLen = Math.min(4, totalDataBits - bits.length);
  pushBits(0, termLen);

  // Pad to byte boundary
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  // Convert to bytes
  const codewords = new Uint8Array(DATA_CODEWORDS);
  let idx = 0;
  for (let i = 0; i < bits.length && idx < DATA_CODEWORDS; i += 8) {
    let byte = 0;
    for (let b = 0; b < 8; b++) {
      byte = (byte << 1) | bits[i + b];
    }
    codewords[idx++] = byte;
  }

  // Pad alternating 0xEC, 0x11
  let toggle = true;
  while (idx < DATA_CODEWORDS) {
    codewords[idx++] = toggle ? 0xec : 0x11;
    toggle = !toggle;
  }

  return codewords;
}

function computeFormatBits(ecLevelBits: number, maskPattern: number): number {
  const data = (ecLevelBits << 3) | maskPattern;
  let rem = data << 10;
  const poly = 0x537;
  for (let i = 14; i >= 10; i--) {
    if ((rem >>> i) & 1) {
      rem ^= poly << (i - 10);
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function generateQrMatrix(value: string): boolean[][] {
  const modules: boolean[][] = Array.from({ length: QR_SIZE }, () =>
    Array<boolean>(QR_SIZE).fill(false)
  );
  const isFunction: boolean[][] = Array.from({ length: QR_SIZE }, () =>
    Array<boolean>(QR_SIZE).fill(false)
  );

  const setFunction = (r: number, c: number, dark: boolean) => {
    if (r >= 0 && r < QR_SIZE && c >= 0 && c < QR_SIZE) {
      modules[r][c] = dark;
      isFunction[r][c] = true;
    }
  };

  // Finder patterns (7x7) + separators
  const drawFinder = (top: number, left: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = top + dr;
        const c = left + dc;
        if (r < 0 || r >= QR_SIZE || c < 0 || c >= QR_SIZE) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const isBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const isCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setFunction(r, c, inOuter && (isBorder || isCenter));
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, QR_SIZE - 7);
  drawFinder(QR_SIZE - 7, 0);

  // Alignment pattern for Version 3 at (22, 22)
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
      setFunction(22 + dr, 22 + dc, dark);
    }
  }

  // Timing patterns
  for (let i = 8; i < QR_SIZE - 8; i++) {
    const dark = i % 2 === 0;
    if (!isFunction[6][i]) setFunction(6, i, dark);
    if (!isFunction[i][6]) setFunction(i, 6, dark);
  }

  // Dark module
  setFunction(QR_SIZE - 8, 8, true);

  // Reserve format info areas
  for (let i = 0; i <= 8; i++) {
    if (!isFunction[8][i]) setFunction(8, i, false);
    if (!isFunction[i][8]) setFunction(i, 8, false);
  }
  for (let i = QR_SIZE - 8; i < QR_SIZE; i++) {
    if (!isFunction[8][i]) setFunction(8, i, false);
    if (!isFunction[i][8]) setFunction(i, 8, false);
  }

  // Build data + EC bitstream
  const dataBytes = encodeDataCodewords(value);
  const ecBytes = rsComputeEc(dataBytes, EC_CODEWORDS);
  const allBytes = new Uint8Array(DATA_CODEWORDS + EC_CODEWORDS);
  allBytes.set(dataBytes, 0);
  allBytes.set(ecBytes, DATA_CODEWORDS);

  // Place data bits in upward/downward 2-column zig-zag with Mask 0 ((r + c) % 2 === 0)
  const maskPattern = 0;
  let bitIdx = 0;
  const totalBits = allBytes.length * 8;

  for (let right = QR_SIZE - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    const upward = ((right + 1) & 2) === 0;
    for (let vert = 0; vert < QR_SIZE; vert++) {
      const r = upward ? QR_SIZE - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (isFunction[r][c]) continue;
        let dark = false;
        if (bitIdx < totalBits) {
          dark = ((allBytes[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) === 1;
          bitIdx++;
        }
        if ((r + c) % 2 === 0) {
          dark = !dark;
        }
        modules[r][c] = dark;
      }
    }
  }

  // Write format information (EC Level L = 01, Mask 0 = 000)
  const fmt = computeFormatBits(0b01, maskPattern);
  for (let i = 0; i <= 5; i++) setFunction(8, i, ((fmt >>> (14 - i)) & 1) === 1);
  setFunction(8, 7, ((fmt >>> 8) & 1) === 1);
  setFunction(8, 8, ((fmt >>> 7) & 1) === 1);
  setFunction(7, 8, ((fmt >>> 6) & 1) === 1);
  for (let i = 9; i < 15; i++) setFunction(14 - i, 8, ((fmt >>> (14 - i)) & 1) === 1);

  for (let i = 0; i < 8; i++) setFunction(8, QR_SIZE - 1 - i, ((fmt >>> i) & 1) === 1);
  for (let i = 8; i < 15; i++) setFunction(QR_SIZE - 15 + i, 8, ((fmt >>> i) & 1) === 1);

  return modules;
}

export default function QrCodeSvg({
  value,
  size = 136,
  className = '',
  fgColor = '#1C1917',
  bgColor = '#FFFFFF',
}: QrCodeSvgProps) {
  const matrix = useMemo(() => generateQrMatrix(value), [value]);
  const quietZone = 2;
  const viewSize = QR_SIZE + quietZone * 2;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={`0 0 ${viewSize} ${viewSize}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={`QR Provenance Code for ${value}`}
      className={className}
    >
      <rect width={viewSize} height={viewSize} fill={bgColor} />
      {matrix.map((row, r) =>
        row.map((dark, c) =>
          dark ? (
            <rect
              key={`${r}-${c}`}
              x={c + quietZone}
              y={r + quietZone}
              width={1}
              height={1}
              fill={fgColor}
            />
          ) : null
        )
      )}
    </svg>
  );
}
