/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface DiceFaceProps {
  value: number;
  label: string;
  color: string;
  styleType: 'label' | 'number' | 'dots' | 'pattern';
  faceType?: 'square' | 'rectangle' | 'triangle';
  clipPathType?: 'north' | 'south' | 'east' | 'west' | 'none';
}

export default function DiceFace({ 
  value, 
  label, 
  color, 
  styleType,
  faceType = 'square',
  clipPathType = 'none' 
}: DiceFaceProps) {
  // Render dice dots based on the face value
  const renderDots = () => {
    const dotElements = [];
    const positions = {
      1: [4],
      2: [0, 8],
      3: [0, 4, 8],
      4: [0, 2, 6, 8],
      5: [0, 2, 4, 6, 8],
      6: [0, 2, 3, 5, 6, 8]
    };

    const activeDots = positions[value as keyof typeof positions] || [];

    for (let i = 0; i < 9; i++) {
      const active = activeDots.includes(i);
      dotElements.push(
        <div key={i} className="flex items-center justify-center w-full h-full">
          {active && (
            <div 
              className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-slate-900 shadow-sm" 
              style={{ transition: 'all 0.3s' }}
            />
          )}
        </div>
      );
    }

    return (
      <div id={`dice-grid-${value}`} className="grid grid-cols-3 grid-rows-3 w-4/5 h-4/5 gap-1 p-1">
        {dotElements}
      </div>
    );
  };

  // Modern stylized geometric background pattern for each face
  const renderPattern = () => {
    const patterns = {
      1: ( // Bottom
        <svg className="w-4/5 h-4/5 opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6">
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
        </svg>
      ),
      2: ( // Front
        <svg className="w-4/5 h-4/5 opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6">
          <line x1="20" y1="20" x2="80" y2="80" />
          <line x1="80" y1="20" x2="20" y2="80" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      ),
      3: ( // Left
        <svg className="w-4/5 h-4/5 opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6">
          <polygon points="50,15 85,75 15,75" />
        </svg>
      ),
      4: ( // Right
        <svg className="w-4/5 h-4/5 opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6">
          <rect x="20" y="20" width="60" height="60" rx="4" />
        </svg>
      ),
      5: ( // Back
        <svg className="w-4/5 h-4/5 opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="5">
          <polygon points="50,15 85,50 50,85 15,50" />
          <circle cx="50" cy="50" r="10" />
        </svg>
      ),
      6: ( // Top
        <svg className="w-4/5 h-4/5 opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6">
          <circle cx="50" cy="50" r="35" strokeDasharray="6 3" />
          <polygon points="50,30 65,60 35,60" fill="currentColor" />
        </svg>
      )
    };

    return patterns[value as keyof typeof patterns] || null;
  };

  const getClipPath = () => {
    if (faceType !== 'triangle') return 'none';
    if (clipPathType === 'north') return 'polygon(50% 0%, 0% 100%, 100% 100%)';
    if (clipPathType === 'south') return 'polygon(50% 100%, 0% 0%, 100% 0%)';
    if (clipPathType === 'east') return 'polygon(100% 50%, 0% 0%, 0% 100%)';
    if (clipPathType === 'west') return 'polygon(0% 50%, 100% 0%, 100% 100%)';
    return 'none';
  };

  const renderTriangleBorder = () => {
    if (faceType !== 'triangle') return null;
    let points = "";
    if (clipPathType === 'north') points = "50,2 2,98 98,98";
    if (clipPathType === 'south') points = "50,98 2,2 98,2";
    if (clipPathType === 'east') points = "98,50 2,2 2,98";
    if (clipPathType === 'west') points = "2,50 98,2 98,98";
    
    return (
      <svg className="absolute inset-0 w-full h-full stroke-slate-900/50 fill-none pointer-events-none z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
        <polygon points={points} strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  };

  return (
    <div
      id={`face-view-${label}`}
      className={`w-full h-full flex flex-col items-center justify-center relative select-none text-slate-900 ${
        faceType === 'triangle' ? 'rounded-none' : 'rounded-xl border-2 border-slate-900/40 shadow-inner'
      }`}
      style={{
        backgroundColor: color,
        clipPath: getClipPath(),
        boxShadow: faceType === 'triangle' ? 'none' : 'inset 0 2px 8px rgba(255,255,255,0.4), inset 0 -2px 8px rgba(0,0,0,0.25)',
      }}
    >
      {/* Background Face Label in tiny text - align closer to center for triangles */}
      <div className={`absolute text-[8px] md:text-[9px] uppercase tracking-wider font-extrabold opacity-40 truncate max-w-[85%] ${
        faceType === 'triangle'
          ? clipPathType === 'north' ? 'bottom-2 left-1/2 -translate-x-1/2'
            : clipPathType === 'south' ? 'top-2 left-1/2 -translate-x-1/2'
            : clipPathType === 'east' ? 'left-2 top-1/2 -translate-y-1/2'
            : 'right-2 top-1/2 -translate-y-1/2'
          : 'top-1.5 left-1.5'
      }`}>
        {label}
      </div>

      {/* Main Face Content based on Style Type */}
      <div className="flex items-center justify-center w-full h-full scale-[0.85]">
        {styleType === 'dots' && renderDots()}
        
        {styleType === 'number' && (
          <span className="text-3xl md:text-4xl font-extrabold tracking-tight drop-shadow-sm select-none">
            {value}
          </span>
        )}

        {styleType === 'pattern' && renderPattern()}

        {styleType === 'label' && (
          <div className="flex flex-col items-center gap-1 px-1 text-center w-full">
            <span className="text-xl md:text-2xl font-black">{value}</span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 uppercase bg-slate-900/10 rounded-md tracking-wider max-w-[90%] truncate">
              {label}
            </span>
          </div>
        )}
      </div>

      {/* Triangle Border Outline */}
      {renderTriangleBorder()}
    </div>
  );
}
