/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NetNode } from '../types';
import { getFlatFaces, getNetBounds } from '../data';

interface MiniNetGridProps {
  rootNode: NetNode;
  active: boolean;
}

export default function MiniNetGrid({ rootNode, active }: MiniNetGridProps) {
  const faces = getFlatFaces(rootNode);

  // Calculate bounds using logical (integer-grid) coordinates
  let minLX = Infinity;
  let maxLX = -Infinity;
  let minLY = Infinity;
  let maxLY = -Infinity;
  for (const f of faces) {
    if (f.logicalX < minLX) minLX = f.logicalX;
    if (f.logicalX > maxLX) maxLX = f.logicalX;
    if (f.logicalY < minLY) minLY = f.logicalY;
    if (f.logicalY > maxLY) maxLY = f.logicalY;
  }

  const gridWidth = maxLX - minLX + 1;
  const gridHeight = maxLY - minLY + 1;

  // Create a 2D array representation of the net layout
  const grid: (typeof faces[0] | null)[][] = Array.from({ length: gridHeight }, () =>
    Array.from({ length: gridWidth }, () => null)
  );

  for (const face of faces) {
    const r = face.logicalY - minLY;
    const c = face.logicalX - minLX;
    if (r >= 0 && r < gridHeight && c >= 0 && c < gridWidth) {
      grid[r][c] = face;
    }
  }

  return (
    <div 
      className={`grid gap-[2px] p-1.5 rounded-lg border w-16 h-12 flex flex-col justify-center items-center select-none shrink-0 transition-all ${
        active 
          ? 'border-blue-600 bg-blue-50/80 shadow-inner'
          : 'border-slate-200 bg-slate-50/80 hover:bg-slate-100/80 hover:border-slate-300'
      }`}
    >
      <div 
        className="grid gap-[2px]"
        style={{
          gridTemplateColumns: `repeat(${gridWidth}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${gridHeight}, minmax(0, 1fr))`,
          width: `${Math.min(48, gridWidth * 11)}px`,
          height: `${Math.min(36, gridHeight * 11)}px`,
        }}
      >
        {grid.map((row, rIdx) =>
          row.map((cell, cIdx) => (
            <div
              key={`${rIdx}-${cIdx}`}
              className="rounded-[1.5px] aspect-square flex items-center justify-center transition-all"
              style={{
                backgroundColor: cell ? cell.color : 'transparent',
                border: cell ? '1px solid rgba(15, 23, 42, 0.4)' : 'none',
                opacity: cell ? (active ? 1.0 : 0.8) : 0,
                // Draw clipped triangles as minor icons inside grid cells for visual cues
                clipPath: cell && cell.faceType === 'triangle'
                  ? cell.clipPathType === 'north' ? 'polygon(50% 0%, 0% 100%, 100% 100%)'
                    : cell.clipPathType === 'south' ? 'polygon(50% 100%, 0% 0%, 100% 0%)'
                    : cell.clipPathType === 'east' ? 'polygon(100% 50%, 0% 0%, 0% 100%)'
                    : 'polygon(0% 50%, 100% 0%, 100% 100%)'
                  : 'none'
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}
