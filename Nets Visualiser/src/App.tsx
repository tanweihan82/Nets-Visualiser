/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  SOLID_NETS, 
  QUIZ_QUESTIONS, 
  getFlatFaces 
} from './data';
import { NetNode } from './types';
import CubeNetScene from './components/CubeNetScene';
import MiniNetGrid from './components/MiniNetGrid';
import { 
  Play, 
  Pause, 
  Layers, 
  Compass, 
  HelpCircle,
  Gem,
  Award,
  ChevronRight,
  Info,
  Home,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Sparkles
} from 'lucide-react';

export default function App() {
  // Navigation: 'dashboard' | 'explorer' | 'quiz'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'explorer' | 'quiz'>('dashboard');
  
  // Solid Type Selection: 'cube' | 'cuboid' | 'prism' | 'pyramid'
  const [selectedSolidType, setSelectedSolidType] = useState<'cube' | 'cuboid' | 'prism' | 'pyramid'>('cube');
  
  // Primary visual states for Sandbox Explorer
  const [selectedNetId, setSelectedNetId] = useState<number>(1);
  const [foldProgress, setFoldProgress] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [animationDirection, setAnimationDirection] = useState<'fold' | 'unfold'>('fold');
  const [animationSpeed, setAnimationSpeed] = useState<number>(1.2); 
  const [styleType, setStyleType] = useState<'label' | 'number' | 'dots' | 'pattern'>('label');
  const [autoRotate, setAutoRotate] = useState<boolean>(false);

  // Quiz States
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [quizSelectedOption, setQuizSelectedOption] = useState<string | null>(null);
  const [quizIsSubmitted, setQuizIsSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizShowResults, setQuizShowResults] = useState<boolean>(false);
  // Separate interactive 3D fold state in Quiz to keep user sandbox clean
  const [quizFoldProgress, setQuizFoldProgress] = useState<number>(0);
  const [quizIsAnimating, setQuizIsAnimating] = useState<boolean>(false);
  const [quizAnimDirection, setQuizAnimDirection] = useState<'fold' | 'unfold'>('fold');

  // Custom interactive face labeling state
  const [customLabels, setCustomLabels] = useState<Record<number, string>>({});

  // Multi-solid logic calculations
  const filteredNets = SOLID_NETS.filter(n => n.solidType === selectedSolidType && n.isValid);
  const activeNet = filteredNets.find(n => n.id === selectedNetId) || filteredNets[0] || SOLID_NETS[0];

  // Auto-align default selectedNetId when changing solid types
  useEffect(() => {
    const matched = SOLID_NETS.filter(n => n.solidType === selectedSolidType && n.isValid);
    if (matched.length > 0) {
      setSelectedNetId(matched[0].id);
    }
  }, [selectedSolidType]);

  // Reset custom labels whenever selectedNetId or selectedSolidType swaps
  useEffect(() => {
    if (activeNet) {
      const faces = getFlatFaces(activeNet.tree);
      const initial: Record<number, string> = {};
      faces.forEach(f => {
        initial[f.id] = f.label;
      });
      setCustomLabels(initial);
      setFoldProgress(0);
      setIsAnimating(false);
      setAnimationDirection('fold');
    }
  }, [selectedNetId, selectedSolidType]);

  // Synchronise active net for Quiz folds
  const currentQuizQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
  useEffect(() => {
    setQuizFoldProgress(0);
    setQuizIsAnimating(false);
    setQuizAnimDirection('fold');
    setQuizSelectedOption(null);
    setQuizIsSubmitted(false);
  }, [currentQuestionIndex, quizShowResults]);

  // 3D Animation Hook for Sandbox
  useEffect(() => {
    if (!isAnimating) return;

    let lastTime = performance.now();
    let frameId: number;

    const animate = (time: number) => {
      const elapsed = (time - lastTime) / 1000;
      lastTime = time;

      const duration = 2.0 / animationSpeed;
      const delta = elapsed / duration;

      setFoldProgress(prev => {
        if (animationDirection === 'fold') {
          const next = prev + delta;
          if (next >= 1.0) {
            setIsAnimating(false);
            setAnimationDirection('unfold');
            return 1.0;
          }
          return next;
        } else {
          const next = prev - delta;
          if (next <= 0.0) {
            setIsAnimating(false);
            setAnimationDirection('fold');
            return 0.0;
          }
          return next;
        }
      });

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isAnimating, animationDirection, animationSpeed]);

  // 3D Animation Hook for Quiz interactive fold
  useEffect(() => {
    if (!quizIsAnimating) return;

    let lastTime = performance.now();
    let frameId: number;

    const animate = (time: number) => {
      const elapsed = (time - lastTime) / 1000;
      lastTime = time;

      // Fixed moderate speed of 1.2x for quiz folds
      const duration = 2.0 / 1.2;
      const delta = elapsed / duration;

      setQuizFoldProgress(prev => {
        if (quizAnimDirection === 'fold') {
          const next = prev + delta;
          if (next >= 1.0) {
            setQuizIsAnimating(false);
            setQuizAnimDirection('unfold');
            return 1.0;
          }
          return next;
        } else {
          const next = prev - delta;
          if (next <= 0.0) {
            setQuizIsAnimating(false);
            setQuizAnimDirection('fold');
            return 0.0;
          }
          return next;
        }
      });

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [quizIsAnimating, quizAnimDirection]);

  // Controls for interactive sandbox
  const toggleAnimation = () => setIsAnimating(!isAnimating);
  const handleInstantFold = () => {
    setIsAnimating(false);
    setFoldProgress(1.0);
    setAnimationDirection('unfold');
  };
  const handleInstantUnfold = () => {
    setIsAnimating(false);
    setFoldProgress(0.0);
    setAnimationDirection('fold');
  };

  const selectNet = (netId: number) => {
    setSelectedNetId(netId);
  };

  // Controls for Quiz folds
  const toggleQuizAnimation = () => setQuizIsAnimating(!quizIsAnimating);

  // Quiz submission calculations
  const handleQuizSubmit = () => {
    if (!quizSelectedOption) return;
    setQuizIsSubmitted(true);
    if (quizSelectedOption === currentQuizQuestion.correctAnswer) {
      setQuizScore(s => s + 1);
    }
    // automatically expand folding scene as visual confirmation feedback
    setQuizIsAnimating(true);
    setQuizFoldProgress(0);
    setQuizAnimDirection('fold');
  };

  const handleQuizNext = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(idx => idx + 1);
    } else {
      setQuizShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setQuizScore(0);
    setQuizShowResults(false);
    setQuizSelectedOption(null);
    setQuizIsSubmitted(false);
  };

  const startTraining = (solid: typeof selectedSolidType) => {
    setSelectedSolidType(solid);
    setActiveTab('explorer');
  };

  // Helper to get labels based on solid types
  const getSolidTitle = (type: typeof selectedSolidType) => {
    switch (type) {
      case 'cube': return "Cube Explorer";
      case 'cuboid': return "Cuboid Explorer";
      case 'prism': return "Triangular Prism";
      case 'pyramid': return "Square Pyramid";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans select-none antialiased">
      
      {/* Top Banner Header */}
      <header id="app-header" className="border-b border-slate-200 bg-white px-6 py-4 shrink-0 shadow-sm z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <button 
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 text-left hover:opacity-90 transition-opacity"
          >
            <div className="w-10 h-10 bg-indigo-600 rounded flex items-center justify-center shrink-0 shadow-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-700 to-violet-500 opacity-80" />
              <div className="w-5 h-5 border-2 border-white rounded-[2px] rotate-12 relative z-10"></div>
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight text-slate-900 uppercase leading-none">
                Spatial Net <span className="text-indigo-600">Studio</span>
              </h1>
              <p className="text-[10px] text-indigo-500 font-extrabold uppercase tracking-widest mt-1">Primary 4 Mathematics syllabus</p>
            </div>
          </button>

          {/* Navigation Bar */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 border border-slate-200 rounded-2xl p-1 self-start">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${
                activeTab === 'dashboard' 
                  ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/40' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              Home
            </button>
            <button
              onClick={() => setActiveTab('explorer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${
                activeTab === 'explorer' 
                  ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/40' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              3D Sandbox
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${
                activeTab === 'quiz' 
                  ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/40' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Interactive Quiz
            </button>
          </div>
        </div>
      </header>

      {/* Main Dynamic Panel Router */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 overflow-hidden flex flex-col">
        
        {/* VIEW 1: INTRO WELCOME SELECTION DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="flex-1 flex flex-col justify-center py-6 md:py-10 space-y-12">
            
            {/* Hero Headers */}
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="px-3.5 py-1 text-[10px] font-extrabold uppercase bg-indigo-50 border border-indigo-150 text-indigo-600 rounded-full tracking-widest inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-550 fill-current" />
                Singapore P4 Math curriculum
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Identify, Explore & Fold <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-800">
                  Nets of 3D Solids
                </span>
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Click any 3D solid below to explore its 2D unfolding flat plans step-by-step, or launch the interactive quiz to challenge your spatial rotation power!
              </p>
            </div>

            {/* Solid Selector Catalog Card Bento-Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto w-full">
              
              {/* Card 1: CUBE */}
              <button 
                onClick={() => startTraining('cube')}
                className="bg-white hover:scale-[1.025] hover:-translate-y-1 transition-all duration-300 border border-slate-200/80 rounded-3xl p-6 text-left shadow-sm hover:shadow-md flex flex-col justify-between h-72 relative group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full filter blur-3xl opacity-60 -mr-6 -mt-6 group-hover:opacity-100 transition-opacity" />
                <div className="w-12 h-12 bg-amber-100 border border-amber-200 rounded-2xl flex items-center justify-center text-amber-600 text-xl font-bold font-mono">
                  🧱
                </div>
                <div className="space-y-2 relative z-10 mt-auto">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-black text-slate-800">1. Cube Explorer</h3>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-xs text-slate-550 leading-relaxed">
                    Check out the <strong>14 valid flat configurations</strong> of a regular hexahedron made of 6 squares.
                  </p>
                  <span className="text-[10px] uppercase font-extrabold tracking-wider bg-amber-50 text-amber-700 px-2.5 py-0.5 border border-amber-100 rounded inline-block">
                    6 Square Faces
                  </span>
                </div>
              </button>

              {/* Card 2: CUBOID */}
              <button 
                onClick={() => startTraining('cuboid')}
                className="bg-white hover:scale-[1.025] hover:-translate-y-1 transition-all duration-300 border border-slate-200/80 rounded-3xl p-6 text-left shadow-sm hover:shadow-md flex flex-col justify-between h-72 relative group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full filter blur-3xl opacity-60 -mr-6 -mt-6 group-hover:opacity-100 transition-opacity" />
                <div className="w-12 h-12 bg-blue-100 border border-blue-200 rounded-2xl flex items-center justify-center text-blue-600 text-xl font-bold font-mono">
                  📦
                </div>
                <div className="space-y-2 relative z-10 mt-auto">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-black text-slate-800">2. Cuboid</h3>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-xs text-slate-550 leading-relaxed">
                    Examine how rectangular folds of three matching pairs of edge dimensions align to construct rectangular blocks.
                  </p>
                  <span className="text-[10px] uppercase font-extrabold tracking-wider bg-blue-50 text-blue-700 px-2.5 py-0.5 border border-blue-100 rounded inline-block">
                    6 Rectangles
                  </span>
                </div>
              </button>

              {/* Card 3: PRISM */}
              <button 
                onClick={() => startTraining('prism')}
                className="bg-white hover:scale-[1.025] hover:-translate-y-1 transition-all duration-305 border border-slate-200/80 rounded-3xl p-6 text-left shadow-sm hover:shadow-md flex flex-col justify-between h-72 relative group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full filter blur-3xl opacity-60 -mr-6 -mt-6 group-hover:opacity-100 transition-opacity" />
                <div className="w-12 h-12 bg-emerald-100 border border-emerald-200 rounded-2xl flex items-center justify-center text-emerald-600 text-xl font-bold font-mono">
                  ⛺
                </div>
                <div className="space-y-2 relative z-10 mt-auto">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-black text-slate-800">3. Triangular Prism</h3>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-xs text-slate-550 leading-relaxed">
                    Learn about prisms capped by two congruent triangles and bounded by three rectangular rolling walls.
                  </p>
                  <span className="text-[10px] uppercase font-extrabold tracking-wider bg-emerald-50 text-emerald-700 px-2.5 py-0.5 border border-emerald-100 rounded inline-block">
                    3 Recs + 2 Tris
                  </span>
                </div>
              </button>

              {/* Card 4: PYRAMID */}
              <button 
                onClick={() => startTraining('pyramid')}
                className="bg-white hover:scale-[1.025] hover:-translate-y-1 transition-all duration-300 border border-slate-200/80 rounded-3xl p-6 text-left shadow-sm hover:shadow-md flex flex-col justify-between h-72 relative group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-violet-50 rounded-full filter blur-3xl opacity-60 -mr-6 -mt-6 group-hover:opacity-100 transition-opacity" />
                <div className="w-12 h-12 bg-violet-100 border border-violet-200 rounded-2xl flex items-center justify-center text-violet-600 text-xl font-bold font-mono">
                  🔺
                </div>
                <div className="space-y-2 relative z-10 mt-auto">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-black text-slate-800">4. Square Pyramid</h3>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-xs text-slate-550 leading-relaxed">
                    Watch star-like nets expand and fold to meet four triangular faces on top of a single central base.
                  </p>
                  <span className="text-[10px] uppercase font-extrabold tracking-wider bg-violet-50 text-violet-700 px-2.5 py-0.5 border border-violet-100 rounded inline-block">
                    1 Square + 4 Tris
                  </span>
                </div>
              </button>

            </div>

            {/* Quick Action Button to Star the Quiz */}
            <div className="flex justify-center max-w-xl mx-auto w-full pt-4">
              <button
                onClick={() => setActiveTab('quiz')}
                className="w-full flex items-center justify-between p-4 bg-indigo-650 hover:bg-indigo-700 text-white rounded-3xl shadow-md transition-all active:scale-[0.98] group relative overflow-hidden"
              >
                {/* Visual accent */}
                <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black/15 to-transparent pointer-events-none" />
                <div className="flex items-center gap-4 relative z-10 text-left">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-2xl">
                    ✏️
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-indigo-200">Interactive Quiz Mode</h4>
                    <p className="text-xs font-bold text-white mt-0.5">Test your syllabus mastery of 3D folding!</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 relative z-15 bg-white text-indigo-900 rounded-2xl px-4 py-2 text-xs font-extrabold">
                  Start Quiz
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            </div>

          </div>
        )}

        {/* VIEW 2: 3D SANDBOX GEOMETRY EXPLORER */}
        {activeTab === 'explorer' && (
          <div className="flex-1 flex flex-col lg:flex-row gap-6 lg:min-h-[700px] overflow-visible">
            
            {/* Left sidebar: list of nets for selected solid */}
            <aside id="nets-catalog-sidebar" className="w-full lg:w-96 shrink-0 flex flex-col h-[380px] lg:h-full bg-white border border-slate-200 rounded-3xl overflow-hidden p-4 gap-4 shadow-sm">
              
              {/* Solid Type Pill Selectors */}
              <div className="space-y-1 pb-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Select Geometry Solid:</span>
                <div className="grid grid-cols-4 bg-slate-100 border border-slate-200 rounded-2xl p-0.5">
                  {(['cube', 'cuboid', 'prism', 'pyramid'] as const).map(sol => (
                    <button
                      key={sol}
                      onClick={() => {
                        setSelectedSolidType(sol);
                      }}
                      className={`py-2 px-1 text-[9px] uppercase font-extrabold tracking-wider rounded-xl transition-all ${
                        selectedSolidType === sol
                          ? 'bg-white text-indigo-600 shadow border border-slate-200/40 font-black'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {sol}
                    </button>
                  ))}
                </div>
              </div>

              {/* Header inside sidebar */}
              <div className="px-1 py-0.5 flex items-center justify-between border-b border-slate-105 pb-3">
                <span className="text-xs font-bold uppercase text-slate-800 tracking-wider">
                  {getSolidTitle(selectedSolidType)} Nets
                </span>
                <span className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-lg border border-indigo-100">
                  {filteredNets.length} VARIANTS
                </span>
              </div>

              {/* Net cards catalog list */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-2 custom-scrollbar">
                {filteredNets.map(net => {
                  const isActive = net.id === selectedNetId;

                  return (
                    <button
                      key={net.id}
                      onClick={() => selectNet(net.id)}
                      className={`w-full text-left p-3 rounded-2xl border flex items-center justify-between gap-3 transition-all relative overflow-hidden group ${
                        isActive 
                          ? 'border-indigo-600 bg-indigo-50/25 shadow-sm shadow-indigo-500/[0.04]' 
                          : 'border-slate-150 bg-white hover:bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      {/* Miniature 2D Net preview */}
                      <MiniNetGrid rootNode={net.tree} active={isActive} />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-mono font-extrabold text-slate-400">#{net.id}</span>
                          <h4 className="text-xs font-bold text-slate-800 truncate group-hover:text-indigo-950 transition-colors">
                            {net.name}
                          </h4>
                        </div>
                        <p className="text-[10px] text-slate-400 truncate mt-0.5">{net.description}</p>
                        <div className="flex items-center gap-1.5 mt-2">
                          <span className="text-[9px] font-extrabold bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded border border-indigo-100">
                            {selectedSolidType.toUpperCase()}
                          </span>
                          <span className="text-[9px] text-slate-400 font-semibold font-mono">Grid: {net.gridWidth}x{net.gridHeight}</span>
                        </div>
                      </div>

                      <ChevronRight className={`w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-650 transition-transform ${
                        isActive ? 'translate-x-0.5 text-indigo-600' : ''
                      }`} />
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Stage Panel: Interactive 3D CubeNetScene & Action deck */}
            <div className="flex-1 flex flex-col gap-6 min-h-[500px] lg:min-h-full overflow-visible">
              
              {/* Visual 3D scene box */}
              <div className="w-full flex-1 min-h-[360px] relative">
                <CubeNetScene 
                  rootNode={activeNet.tree} 
                  foldProgress={foldProgress}
                  styleType={styleType}
                  autoRotate={autoRotate}
                  customLabels={customLabels}
                />
              </div>

              {/* Lower Controls card deck */}
              <div id="controls-deck-card" className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm space-y-5 shrink-0">
                
                {/* Play toggler and Folding angle slider */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={toggleAnimation}
                      className={`h-11 px-6 rounded-full font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95 ${
                        isAnimating 
                          ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm' 
                          : 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm'
                      }`}
                    >
                      {isAnimating ? (
                        <>
                          <Pause className="w-4 h-4 fill-current" />
                          Pause Fold
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current" />
                          {foldProgress === 0 ? 'Fold Net' : foldProgress === 1 ? 'Unfold' : 'Continue'}
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-1 bg-slate-100 border border-slate-250/60 rounded-full p-1 h-11 px-1.5">
                      <button
                        onClick={handleInstantUnfold}
                        disabled={foldProgress === 0 && !isAnimating}
                        className={`px-3 py-1.5 text-[10px] font-extrabold uppercase rounded-full transition-all disabled:opacity-35 disabled:pointer-events-none active:scale-95 ${
                          foldProgress === 0 
                            ? 'bg-white text-slate-900 shadow-sm border border-slate-200/40' 
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        Flat Net
                      </button>
                      <button
                        onClick={handleInstantFold}
                        disabled={foldProgress === 1 && !isAnimating}
                        className={`px-3 py-1.5 text-[10px] font-extrabold uppercase rounded-full transition-all disabled:opacity-35 disabled:pointer-events-none active:scale-95 ${
                          foldProgress === 1 
                            ? 'bg-white text-slate-900 shadow-sm border border-slate-200/40' 
                            : 'text-slate-400 hover:text-slate-850'
                        }`}
                      >
                        Solid 3D
                      </button>
                    </div>
                  </div>

                  {/* Manual Fold Progress Drag element */}
                  <div className="flex-1 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>Manual Angle Slider</span>
                      <span className="font-mono text-indigo-600 font-extrabold">{Math.round(foldProgress * 90)}° ({Math.round(foldProgress * 100)}%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">FLAT (0°)</span>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.001"
                        value={foldProgress}
                        onChange={(e) => {
                          setIsAnimating(false);
                          setFoldProgress(parseFloat(e.target.value));
                        }}
                        className="flex-1 accent-indigo-600 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer border border-slate-205"
                      />
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">FOLDED (90°)</span>
                    </div>
                  </div>
                </div>

                {/* Sub configuration options row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1 text-slate-600">
                  
                  {/* Speed Modifier */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Animation Speed:
                      </span>
                      <span className="text-[10px] font-mono font-extrabold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                        {animationSpeed.toFixed(1)}x {animationSpeed < 0.8 ? 'Slow' : animationSpeed <= 1.5 ? 'Moderate' : 'Fast'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-xl px-3 py-1.5 h-10">
                      <span className="text-[9px] text-slate-400 font-bold select-none">0.2x</span>
                      <input
                        type="range"
                        min="0.2"
                        max="3.0"
                        step="0.1"
                        value={animationSpeed}
                        onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
                        className="flex-1 accent-indigo-600 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="text-[9px] text-slate-400 font-bold select-none">3.0x</span>
                    </div>
                  </div>

                  {/* Style Skin Mode */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                      Face Appearance Skin:
                    </span>
                    <div className="flex bg-slate-100 border border-slate-200 rounded-xl p-1 gap-1">
                      {[
                        { key: 'label', name: 'Symbols' },
                        { key: 'dots', name: 'Dice 🎲' },
                        { key: 'number', name: '1-6' },
                        { key: 'pattern', name: 'Vector' }
                      ].map(styleOpt => (
                        <button
                          key={styleOpt.key}
                          onClick={() => setStyleType(styleOpt.key as any)}
                          className={`flex-1 py-1.5 px-1 rounded-lg text-[9px] font-bold transition-all ${
                            styleType === styleOpt.key
                              ? 'bg-white text-indigo-900 shadow-sm border border-slate-250/20'
                              : 'text-slate-500 hover:text-slate-850'
                          }`}
                        >
                          {styleOpt.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Auto loop rotating */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                      3D Perspective Loop:
                    </span>
                    <button
                      onClick={() => setAutoRotate(!autoRotate)}
                      className={`w-full flex items-center justify-between p-1 bg-slate-100 border border-slate-200 rounded-xl px-4 py-2 text-xs font-bold text-slate-705 cursor-pointer h-10`}
                    >
                      <span>{autoRotate ? 'Perspective spinning' : 'Stay locked'}</span>
                      <div className={`w-8 h-4 rounded-full transition-all border p-0.5 relative flex items-center ${
                        autoRotate ? 'bg-indigo-100 justify-end' : 'bg-slate-200 justify-start'
                      }`}>
                        <div className={`w-3 h-3 rounded-full ${autoRotate ? 'bg-indigo-600' : 'bg-slate-400'}`} />
                      </div>
                    </button>
                  </div>

                </div>

                {/* Observation Context Area */}
                <div className="border-l-4 border-indigo-600 bg-indigo-50/20 rounded-r-2xl border-y border-r border-slate-200/60 p-4 flex items-start gap-3.5 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                    <Info className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="text-xs">
                    <span className="font-extrabold text-slate-950 text-[10px] uppercase tracking-wider block mb-0.5">Active Observation Point:</span>
                    <span className="text-slate-600 leading-relaxed block mt-1">
                      {foldProgress === 0 ? (
                        <>You are inspecting the flat 2D pattern representation. Try out different templates in the library. Bounding box coordinates calculate to {activeNet.gridWidth}x{activeNet.gridHeight}. Opposing sides will fold upward. Edit face tags below if desired!</>
                      ) : foldProgress === 1 ? (
                        <>Successfully assembled 3D closed space state! Check out how matching faces align: opposite dice values sum to 7. Opposite rectangles are of congruent sizes. Triangles cap the joints smoothly.</>
                      ) : (
                        <>Currently halting at {Math.round(foldProgress * 100)}% progress. Hinges bend by {Math.round(foldProgress * 90)} degrees. Real-time GPU matrix rotations represent 3D isometric perspectives.</>
                      )}
                    </span>
                  </div>
                </div>

              </div>

              {/* Interactive Custom Face Labeling Frame */}
              <div id="labels-assign-card" className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight flex items-center gap-1.5">
                      <span className="text-indigo-600 text-base">🏷️</span> Interactive Custom Net Labels
                    </h3>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-medium">
                      Personalize individual faces of the net with custom text. The customized labels will rotate and fold with the 3D meshes:
                    </p>
                  </div>
                  {foldProgress > 0 && (
                    <span className="text-[9px] font-bold text-amber-600 bg-amber-50 border border-amber-100 rounded-full px-2.5 py-0.5 animate-pulse shrink-0">
                      ⚠️ Unfold net to edit face labels
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {getFlatFaces(activeNet.tree).map((face, index) => {
                    const currentVal = customLabels[face.id] !== undefined ? customLabels[face.id] : face.label;
                    const isFolded = foldProgress > 0;
                    return (
                      <div 
                        key={face.id} 
                        className="bg-slate-50 border border-slate-200/60 rounded-2xl p-3 flex flex-col justify-between gap-2.5 transition-all hover:bg-slate-50/80 hover:shadow-sm"
                      >
                        {/* Visual indicators */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-4 h-4 rounded shadow-inner border border-black/10 shrink-0" 
                              style={{ 
                                backgroundColor: face.color,
                                clipPath: face.faceType === 'triangle'
                                  ? face.clipPathType === 'north' ? 'polygon(50% 0%, 0% 100%, 100% 100%)'
                                    : face.clipPathType === 'south' ? 'polygon(50% 100%, 0% 0%, 100% 0%)'
                                    : face.clipPathType === 'east' ? 'polygon(100% 50%, 0% 0%, 0% 100%)'
                                    : 'polygon(0% 50%, 100% 0%, 100% 100%)'
                                  : 'none'
                              }}
                            />
                            <span className="text-[9px] font-mono font-black text-slate-450 uppercase">
                              Face {index + 1}
                            </span>
                          </div>
                          <span className="text-[8px] font-extrabold text-slate-300 pr-1 select-all font-mono">
                            {face.label}
                          </span>
                        </div>

                        {/* Text inputs */}
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            disabled={isFolded}
                            value={currentVal}
                            onChange={(e) => {
                              setCustomLabels(prev => ({
                                ...prev,
                                [face.id]: e.target.value
                              }));
                            }}
                            className="w-full text-xs font-bold bg-white border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600/30 rounded-lg px-2.5 py-1 text-slate-800 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                            placeholder="Type label name..."
                          />

                          {/* Quick Presets */}
                          <div className="flex flex-wrap gap-1">
                            {['Top', 'Bottom', 'Left', 'Right', 'Front', 'Back'].map(preset => (
                              <button
                                key={preset}
                                type="button"
                                disabled={isFolded}
                                onClick={() => {
                                  setCustomLabels(prev => ({
                                    ...prev,
                                    [face.id]: preset
                                  }));
                                }}
                                className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded transition-all disabled:opacity-30 ${
                                  currentVal === preset
                                    ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                                    : 'bg-slate-200 text-slate-500 hover:bg-slate-300 hover:text-slate-700'
                                }`}
                              >
                                {preset}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>


            </div>

          </div>
        )}

        {/* VIEW 3: SPATIAL CUBE/PRISM/PYRAMID FOLDING QUIZ */}
        {activeTab === 'quiz' && (
          <div className="flex-1 flex flex-col gap-6">
            
            {/* Upper title bar with back control */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-slate-200 p-4 md:p-5 rounded-3xl shadow-sm shrink-0">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="w-9 h-9 rounded-full bg-slate-150 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h3 className="text-sm font-black text-slate-900 uppercase">Syllabus Quiz: Nets validation</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Primary 4 geometry evaluation metrics</p>
                </div>
              </div>

              {/* Progress Tracker */}
              {!quizShowResults && (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {QUIZ_QUESTIONS.map((_, idx) => (
                      <div
                        key={idx}
                        className={`w-3 h-3 rounded-full border transition-all ${
                          idx === currentQuestionIndex 
                            ? 'bg-indigo-600 border-indigo-600 scale-125' 
                            : idx < currentQuestionIndex
                              ? 'bg-indigo-100 border-indigo-150'
                              : 'bg-slate-100 border-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-mono font-black text-slate-500 ml-2">
                    {currentQuestionIndex + 1} / {QUIZ_QUESTIONS.length}
                  </span>
                </div>
              )}
            </div>

            {/* Main Quiz Board split column setup */}
            {!quizShowResults ? (
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
                
                {/* Left block (7 cols): Interactively test folding of quiz net right on the page */}
                <div className="lg:col-span-7 flex flex-col gap-4 min-h-[360px] relative">
                  
                  {/* Realtime 3D Scene View */}
                  <div className="flex-1 relative rounded-3xl overflow-hidden border border-slate-200 bg-white">
                    <CubeNetScene 
                      rootNode={currentQuizQuestion.net.tree}
                      foldProgress={quizFoldProgress}
                      styleType="label"
                      autoRotate={false}
                    />

                    {/* Left margin overlays pointing out valid / invalid labels */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-900 text-white inline-flex items-center gap-1 border border-white/10 shadow-md">
                        🏷️ Solid: {currentQuizQuestion.net.solidType.toUpperCase()} NET
                      </span>
                    </div>

                    {/* Reset visual helper label overlay */}
                    <div className="absolute bottom-4 left-4 z-10 max-w-[80%]">
                      <div className="p-3 bg-slate-900/40 backdrop-blur-md text-white rounded-xl text-[10.5px] font-bold leading-normal border border-white/10 select-none">
                        💡 <strong>Interactive Hint:</strong> Observe carefully or slide the manual fold controls below to watch the flaps fold together and collide.
                      </div>
                    </div>
                  </div>

                  {/* Test Fold Bar */}
                  <div className="bg-white border border-slate-200 p-4 rounded-3xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={toggleQuizAnimation}
                        className={`h-10 px-5 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
                          quizIsAnimating 
                            ? 'bg-amber-600 text-white hover:bg-amber-750' 
                            : 'bg-indigo-600 text-white hover:bg-indigo-755'
                        }`}
                      >
                        {quizIsAnimating ? (
                          <>
                            <Pause className="w-3.5 h-3.5" />
                            Pause
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" />
                            {quizFoldProgress === 0 ? 'Fold Net' : 'Unfold'}
                          </>
                        )}
                      </button>

                      <div className="flex gap-1">
                        <button
                          onClick={() => {
                            setQuizIsAnimating(false);
                            setQuizFoldProgress(0.0);
                            setQuizAnimDirection('fold');
                          }}
                          className="px-2.5 py-1 text-[9px] uppercase font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all"
                        >
                          Flat 2D
                        </button>
                        <button
                          onClick={() => {
                            setQuizIsAnimating(false);
                            setQuizFoldProgress(1.0);
                            setQuizAnimDirection('unfold');
                          }}
                          className="px-2.5 py-1 text-[9px] uppercase font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all"
                        >
                          Stand 3D
                        </button>
                      </div>
                    </div>

                    {/* Slider Progress Bar */}
                    <div className="flex-1 flex items-center gap-2 w-full">
                      <span className="text-[9px] text-slate-400 font-bold">FLAT</span>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.005"
                        value={quizFoldProgress}
                        onChange={(e) => {
                          setQuizIsAnimating(false);
                          setQuizFoldProgress(parseFloat(e.target.value));
                        }}
                        className="flex-1 accent-indigo-600 h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer border border-slate-200"
                      />
                      <span className="text-[9px] text-slate-400 font-bold">3D SOLID</span>
                    </div>
                  </div>

                </div>

                {/* Right block (5 cols): Card Questionnaire */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm flex-1 flex flex-col justify-between overflow-y-auto">
                    
                    <div className="space-y-6">
                      
                      {/* Active category pill */}
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-[9px] uppercase font-extrabold tracking-widest text-slate-500">
                          Question {currentQuestionIndex + 1}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-400">
                          Score Tracker: <span className="text-indigo-600 font-black">{quizScore}</span> correct
                        </span>
                      </div>

                      {/* Question Text */}
                      <h4 className="text-sm font-black text-slate-900 uppercase leading-relaxed border-b border-slate-100 pb-4">
                        {currentQuizQuestion.questionText}
                      </h4>

                      {/* Form options */}
                      <div className="space-y-2.5">
                        {currentQuizQuestion.options.map(option => {
                          const isSelected = quizSelectedOption === option;
                          const isCorrect = option === currentQuizQuestion.correctAnswer;
                          
                          let btnStyle = "border-slate-200 bg-white hover:bg-slate-50 text-slate-800";
                          if (isSelected && !quizIsSubmitted) {
                            btnStyle = "border-indigo-600 bg-indigo-50/20 text-indigo-900 ring-1 ring-indigo-600/30 font-bold";
                          }
                          if (quizIsSubmitted) {
                            if (isCorrect) {
                              btnStyle = "border-green-500 bg-green-50/25 text-green-950 font-bold";
                            } else if (isSelected) {
                              btnStyle = "border-red-500 bg-red-50/20 text-red-950 font-bold";
                            } else {
                              btnStyle = "border-slate-100 bg-slate-50/20 text-slate-400 pointer-events-none";
                            }
                          }

                          return (
                            <button
                              key={option}
                              disabled={quizIsSubmitted}
                              onClick={() => setQuizSelectedOption(option)}
                              className={`w-full p-4 text-left text-xs font-bold rounded-2xl border transition-all flex items-start gap-3 justify-between ${btnStyle}`}
                            >
                              <div className="flex items-start gap-2 max-w-[90%]">
                                <span className={`w-5 h-5 rounded-full flex items-center justify-center border font-mono text-[9px] font-black shrink-0 ${
                                  isSelected 
                                    ? 'bg-indigo-600 text-white border-indigo-600' 
                                    : 'bg-slate-50 text-slate-500 border-slate-200'
                                }`}>
                                  {option.startsWith("Yes") ? "A" : option.startsWith("No") ? "B" : "C"}
                                </span>
                                <span className="leading-relaxed mt-0.5">{option}</span>
                              </div>

                              {quizIsSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />}
                              {quizIsSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />}
                            </button>
                          );
                        })}
                      </div>

                    </div>

                    {/* Bottom deck: submitting or continuing actions */}
                    <div className="pt-6 border-t border-slate-100 mt-6 space-y-4">
                      
                      {quizIsSubmitted && (
                        <div className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                          quizSelectedOption === currentQuizQuestion.correctAnswer
                            ? 'bg-green-50/30 border-green-200 text-green-905'
                            : 'bg-amber-50/30 border-amber-200 text-amber-900'
                        }`}>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm">
                              {quizSelectedOption === currentQuizQuestion.correctAnswer ? "🎉 Excellent!" : "💡 Syllabus Insight:"}
                            </span>
                          </div>
                          {currentQuizQuestion.explanation}
                        </div>
                      )}

                      {!quizIsSubmitted ? (
                        <button
                          disabled={!quizSelectedOption}
                          onClick={handleQuizSubmit}
                          className="w-full py-3.5 rounded-full text-xs font-extrabold uppercase tracking-widest text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow active:scale-95 flex items-center justify-center gap-1 cursor-pointer"
                        >
                          Check Fold Results
                        </button>
                      ) : (
                        <button
                          onClick={handleQuizNext}
                          className="w-full py-3.5 rounded-full text-xs font-extrabold uppercase tracking-widest text-white bg-slate-900 hover:bg-slate-800 transition-all shadow active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {currentQuestionIndex < QUIZ_QUESTIONS.length - 1 ? 'Go to Next Question' : 'Complete Quiz'}
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      )}

                    </div>

                  </div>
                </div>

              </div>
            ) : (
              
              /* Quiz completion certificate dashboard */
              <div className="flex-1 flex flex-col justify-center items-center py-10 max-w-2xl mx-auto w-full">
                <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-md text-center max-w-xl space-y-6 w-full relative overflow-hidden">
                  
                  {/* Decorative background circle */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-indigo-50/60 rounded-full filter blur-3xl -mt-10 pointer-events-none" />

                  {/* Golden Award Badge */}
                  <div className="relative">
                    <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 text-4xl mx-auto shadow-inner border border-amber-200 animate-bounce">
                      🏆
                    </div>
                    <span className="absolute bottom-0 right-1/2 translate-x-10 px-2 py-0.5 bg-indigo-650 text-white text-[8px] font-extrabold uppercase tracking-widest rounded-full border border-indigo-700">
                      Mastery
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl font-black text-slate-905 uppercase tracking-wide">
                      Spatial Certificate Achieved!
                    </h3>
                    <p className="text-slate-500 text-xs max-w-md mx-auto leading-relaxed">
                      Splendid work! You have finished the Singapore P4 Math 3D Solid Nets Identification challenge module.
                    </p>
                  </div>

                  {/* Score breakdown metrics card */}
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-150/70 p-5 rounded-2xl">
                    <div className="text-center space-y-1 border-r border-slate-200">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Final Score:</span>
                      <span className="text-3xl font-black text-indigo-600 font-mono">
                        {quizScore} <span className="text-slate-400 text-sm font-semibold">/ {QUIZ_QUESTIONS.length}</span>
                      </span>
                    </div>

                    <div className="text-center space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Syllabus rating:</span>
                      <span className="text-lg font-extrabold text-slate-800 uppercase block pt-1.5">
                        {quizScore >= 7 ? '★ High Honors ★' : quizScore >= 5 ? '★ Passing Merit ★' : 'Training Level'}
                      </span>
                    </div>
                  </div>

                  <p className="text-[10.5px] leading-relaxed text-slate-500 italic max-w-sm mx-auto">
                    {quizScore >= 6 
                      ? "“Outstanding spatial reasoning capacity! You easily visualize the joint hinges folding under 90-degree rotations without the help of 3D grids.”"
                      : "“Great progress! Practice interactive folding a bit more in the 3D Sandbox Explorer to easily identify overlapping rectangles.”"
                    }
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      onClick={resetQuiz}
                      className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-750 text-white rounded-2xl text-xs font-bold uppercase tracking-wider shadow transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Try Quiz Again
                    </button>
                    <button
                      onClick={() => setActiveTab('explorer')}
                      className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-bold uppercase tracking-wider shadow transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Compass className="w-4 h-4" />
                      Open 3D Sandbox
                    </button>
                  </div>

                </div>
              </div>

            )}

          </div>
        )}

      </main>

      {/* System Footer Bar */}
      <footer className="border-t border-slate-200 bg-white py-4 px-6 text-center select-none shrink-0 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
            Spatial Geometry Net Studio &middot; Curated for Primary 4 Mathematics Syllabus
          </p>
          <p className="text-[9px] text-indigo-600 bg-indigo-50/80 px-2.5 py-1 rounded-lg border border-indigo-100 font-bold uppercase select-all font-mono">
            Pure CSS 3D Matrix Rendering Engine
          </p>
        </div>
      </footer>

    </div>
  );
}
