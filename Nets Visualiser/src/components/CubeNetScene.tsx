/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { NetNode } from '../types';
import DiceFace from './DiceFace';
import { getNetBounds } from '../data';
import { Rotate3d, Maximize2, Minimize2, Undo, HelpCircle } from 'lucide-react';

interface CubeNetSceneProps {
  rootNode: NetNode;
  foldProgress: number; // 0 to 1
  styleType: 'label' | 'number' | 'dots' | 'pattern';
  autoRotate: boolean;
  customLabels?: Record<number, string>;
}

// Recursive child nodes for the cube net folding
interface NetFoldNodeProps {
  key?: string | number;
  node: NetNode;
  foldProgress: number;
  L: number;
  styleType: 'label' | 'number' | 'dots' | 'pattern';
  customLabels?: Record<number, string>;
  parentWMult: number;
  parentHMult: number;
  parentFaceType?: 'square' | 'rectangle' | 'triangle';
}

function NetFoldNode({ 
  node, 
  foldProgress, 
  L, 
  styleType, 
  customLabels,
  parentWMult,
  parentHMult,
  parentFaceType = 'square'
}: NetFoldNodeProps) {
  const wMult = node.widthMult !== undefined ? node.widthMult : 1.0;
  const hMult = node.heightMult !== undefined ? node.heightMult : 1.0;
  const ff = node.foldFactor !== undefined ? node.foldFactor : 1.0;
  
  const widthPx = wMult * L;
  const heightPx = hMult * L;
  const parentWidthPx = parentWMult * L;
  const parentHeightPx = parentHMult * L;
  
  const angle = foldProgress * 90 * ff;
  
  let transform = "";
  let origin = "";

  if (node.id === 3 && node.label === 'West Tri' && parentFaceType === 'triangle') {
    // West Tri under North Tri
    origin = `${widthPx}px ${parentHeightPx}px`; // Align with bottom-right corner of the parent's triangular base (precisely where the slant edge starts)
    transform = `translateX(${-widthPx}px) rotateZ(30deg) rotateY(${angle}deg) rotateZ(-30deg)`;
  } else if (node.id === 4 && node.label === 'East Tri' && parentFaceType === 'triangle') {
    // East Tri under South Tri
    origin = "0px 0px"; // Align with top-left corner of the child's box (precisely where the slant edge starts)
    transform = `translateX(${parentWidthPx}px) rotateZ(-30deg) rotateY(${-angle}deg) rotateZ(30deg)`;
  } else if (node.dir === 'N') {
    origin = "bottom";
    transform = `translateY(${-heightPx}px) rotateX(${-angle}deg)`;
  } else if (node.dir === 'S') {
    origin = "top";
    transform = `translateY(${parentHeightPx}px) rotateX(${angle}deg)`;
  } else if (node.dir === 'E') {
    origin = "left";
    transform = `translateX(${parentWidthPx}px) rotateY(${-angle}deg)`;
  } else if (node.dir === 'W') {
    origin = "right";
    transform = `translateX(${-widthPx}px) rotateY(${angle}deg)`;
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: `${widthPx}px`,
        height: `${heightPx}px`,
        transform,
        transformOrigin: origin,
        transformStyle: 'preserve-3d',
      }}
      className="transition-all duration-100 ease-out"
    >
      <DiceFace 
        value={node.diceValue} 
        label={customLabels?.[node.id] !== undefined ? customLabels[node.id] : node.label} 
        color={node.color} 
        styleType={styleType} 
        faceType={node.faceType}
        clipPathType={node.clipPathType}
      />

      {node.children.map(child => (
        <NetFoldNode 
          key={child.id} 
          node={child} 
          foldProgress={foldProgress} 
          L={L}
          styleType={styleType}
          customLabels={customLabels}
          parentWMult={wMult}
          parentHMult={hMult}
          parentFaceType={node.faceType || 'square'}
        />
      ))}
    </div>
  );
}

export default function CubeNetScene({
  rootNode,
  foldProgress,
  styleType,
  autoRotate,
  customLabels,
}: CubeNetSceneProps) {
  // Size of a single face of the cube in pixels - dynamically adjust on mount/resize
  const [L, setL] = useState(70);
  const containerRef = useRef<HTMLDivElement>(null);

  // Viewport Orbit rotation angles (degrees)
  const [pitch, setPitch] = useState(-25); // vertical rotation
  const [yaw, setYaw] = useState(-35);   // horizontal rotation
  const [isDragging, setIsDragging] = useState(false);
  const [zoom, setZoom] = useState(1.0);

  const startPointerRef = useRef({ x: 0, y: 0 });
  const startRotationRef = useRef({ pitch: -25, yaw: -35 });
  const autoRotateRequestRef = useRef<number | null>(null);

  // Resize listener to fit the interactive 3D container nicely
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;
        const minDim = Math.min(width, height);
        // Compute face size based on boundary dimensions to avoid clipping
        const optimalL = Math.max(50, Math.min(85, Math.floor(minDim / 4.8)));
        setL(optimalL);
      }
    };

    handleResize();
    const observer = new ResizeObserver(handleResize);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // Continuous auto rotation effect
  useEffect(() => {
    if (autoRotate && !isDragging) {
      let lastTime = performance.now();
      const updateRotation = (time: number) => {
        const dt = time - lastTime;
        lastTime = time;
        setYaw(prev => (prev + dt * 0.02) % 360);
        autoRotateRequestRef.current = requestAnimationFrame(updateRotation);
      };
      autoRotateRequestRef.current = requestAnimationFrame(updateRotation);
    } else {
      if (autoRotateRequestRef.current !== null) {
        cancelAnimationFrame(autoRotateRequestRef.current);
        autoRotateRequestRef.current = null;
      }
    }

    return () => {
      if (autoRotateRequestRef.current !== null) {
        cancelAnimationFrame(autoRotateRequestRef.current);
      }
    };
  }, [autoRotate, isDragging]);

  // Pointer drag event handlers for full 3D interactive orbit rotation
  const handlePointerDown = (e: React.PointerEvent) => {
    if (containerRef.current) {
      containerRef.current.setPointerCapture(e.pointerId);
    }
    setIsDragging(true);
    startPointerRef.current = { x: e.clientX, y: e.clientY };
    startRotationRef.current = { pitch, yaw };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - startPointerRef.current.x;
    const dy = e.clientY - startPointerRef.current.y;

    // Scale drag sensitivity
    setYaw((startRotationRef.current.yaw + dx * 0.6) % 360);
    setPitch(Math.max(-85, Math.min(85, startRotationRef.current.pitch - dy * 0.6)));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const resetView = () => {
    setPitch(-25);
    setYaw(-35);
    setZoom(1.0);
  };

  const zoomIn = () => setZoom(z => Math.min(1.5, z + 0.15));
  const zoomOut = () => setZoom(z => Math.max(0.6, z - 0.15));

  // Compute the optimal centering offset for the flat net
  const bounds = getNetBounds(rootNode);
  const centerX = (bounds.minX + bounds.maxX) / 2;
  const centerY = (bounds.minY + bounds.maxY) / 2;

  // Root translation offsets to smoothly transition center pivots
  const t = foldProgress;
  const rootW = rootNode.widthMult !== undefined ? rootNode.widthMult : 1.0;
  const rootH = rootNode.heightMult !== undefined ? rootNode.heightMult : 1.0;

  const currentOffsetX = -(1 - t) * centerX * L - (rootW * L) / 2;
  const currentOffsetY = -(1 - t) * centerY * L - (rootH * L) / 2;
  const currentOffsetZ = t * (rootH * L / 2);

  return (
    <div id="3d-viewer-card" className="flex flex-col h-full bg-white border border-slate-200 rounded-3xl relative overflow-hidden shadow-sm">
      {/* 3D Scene Controls & Metadata Header */}
      <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-start pointer-events-none">
        <div className="flex flex-col gap-1 select-none pointer-events-auto bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl px-3 py-2 text-slate-800 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-500">
            <Rotate3d className="w-3.5 h-3.5 text-blue-600" />
            3D Interactive Orbit
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">
            Pitch: {Math.round(pitch)}° | Yaw: {Math.round(yaw)}°
          </div>
        </div>

        {/* Action icons */}
        <div className="flex gap-1.5 pointer-events-auto bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl p-1 shadow-sm">
          <button
            onClick={zoomIn}
            className="p-1.5 hover:bg-slate-50 text-slate-500 hover:text-slate-900 rounded-md transition-all active:scale-95"
            title="Zoom In"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <button
            onClick={zoomOut}
            className="p-1.5 hover:bg-slate-50 text-slate-500 hover:text-slate-900 rounded-md transition-all active:scale-95"
            title="Zoom Out"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button
            onClick={resetView}
            className="p-1.5 hover:bg-slate-50 text-slate-500 hover:text-slate-900 rounded-md transition-all active:scale-95"
            title="Reset View Adjustment"
          >
            <Undo className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Floating Interactive Help Info overlay */}
      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 select-none pointer-events-none">
        <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-lg px-2.5 py-1.5 text-[10px] text-slate-500 font-medium shadow-sm">
          Drag on the stage to rotate &middot; Use scroll/buttons to zoom
        </div>
      </div>

      {/* Primary 3D Interaction Stage Canvas */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`flex-1 w-full h-full relative cursor-grab select-none active:cursor-grabbing flex items-center justify-center`}
        style={{
          perspective: '1200px',
          perspectiveOrigin: '50% 50%',
          userSelect: 'none',
          touchAction: 'none'
        }}
      >
        {/* Subtle grid backdrop decoration representing isometric space */}
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none" 
          style={{
            backgroundImage: 'radial-gradient(#000 1.2px, transparent 0)',
            backgroundSize: '32px 32px'
          }}
        />

        {/* Isometric ground shadow helper */}
        <div
          style={{
            transform: `rotateX(${pitch}deg) rotateY(${yaw}deg) translateZ(${-L * 1.5}px)`,
            transformStyle: 'preserve-3d',
            width: '100px',
            height: '100px',
            opacity: 0.05 + (1 - t) * 0.03, // darken shadow slightly when flat
            transition: 'opacity 0.3s'
          }}
          className="absolute flex items-center justify-center pointer-events-none"
        >
          <div 
            className="rounded-full bg-black filter blur-2xl transition-all duration-300"
            style={{
              width: `${L * (2 + (1 - t) * 1.2)}px`,
              height: `${L * (2 + (1 - t) * 1.2)}px`,
            }}
          />
        </div>

        {/* Main 3D Pitch/Yaw Rotational Frame wrapper */}
        <div
          style={{
            transform: `rotateX(${pitch}deg) rotateY(${yaw}deg) scale3d(${zoom}, ${zoom}, ${zoom})`,
            transformStyle: 'preserve-3d',
          }}
          className="w-0 h-0 flex items-center justify-center transition-transform duration-150 ease-out"
        >
          {/* Main Net coordinate-re-centering space */}
          <div
            style={{
              position: 'absolute',
              width: `${rootW * L}px`,
              height: `${rootH * L}px`,
              transform: `translate3d(${currentOffsetX}px, ${currentOffsetY}px, ${currentOffsetZ}px)`,
              transformStyle: 'preserve-3d',
            }}
            className="transition-transform duration-100 ease-out"
          >
            {/* The base root face rendered along with its recursive children */}
            <DiceFace 
              value={rootNode.diceValue} 
              label={customLabels?.[rootNode.id] !== undefined ? customLabels[rootNode.id] : rootNode.label} 
              color={rootNode.color} 
              styleType={styleType} 
              faceType={rootNode.faceType}
              clipPathType={rootNode.clipPathType}
            />

            {rootNode.children.map(child => (
              <NetFoldNode 
                key={child.id} 
                node={child} 
                foldProgress={foldProgress} 
                L={L}
                styleType={styleType}
                customLabels={customLabels}
                parentWMult={rootW}
                parentHMult={rootH}
                parentFaceType={rootNode.faceType || 'square'}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
