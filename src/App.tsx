import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnatomyHUD, SECTIONS } from './components/AnatomyHUD';
import type { Section } from './components/AnatomyHUD';
import { InfoCard } from './components/InfoCard';
import { Activity, ShieldCheck, Eye, EyeOff } from 'lucide-react';

const TOTAL_FRAMES = 224;

export default function App() {
  const [imagesLoadedCount, setImagesLoadedCount] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(1);
  const activeSection = SECTIONS.find(
    (sec) => currentFrame >= sec.startFrame && currentFrame <= sec.endFrame
  ) || SECTIONS[0];
  const activeSectionId = activeSection.id;
  const [hudVisible, setHudVisible] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);


  // Dragging / swiping gesture trackers
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startFrameOnDrag = useRef(1);

  // 1. Preload all 224 dynamic images concurrently with progressive loading feedback
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];
    let isMounted = true;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameStr = String(i).padStart(3, '0');
      img.src = `${import.meta.env.BASE_URL}images/ezgif-frame-${frameStr}.jpg`;

      const handleLoad = () => {
        if (!isMounted) return;
        loadedCount++;

        images[i - 1] = img;
        imagesRef.current = images; // Progressive caching
        setImagesLoadedCount(loadedCount); // Triggers visual redraw progressively
      };

      img.onload = handleLoad;
      img.onerror = handleLoad; // Safe fallback in case network interrupts
    }

    return () => {
      isMounted = false;
    };
  }, []);



  // 3. Canvas rendering loop - renders direct crisp frames without blurry blending
  const drawFrame = useCallback((frameNum: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;

    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const frameIndex = Math.min(
      Math.max(1, Math.round(frameNum)),
      TOTAL_FRAMES
    );

    const img = imagesRef.current[frameIndex - 1];
    const cw = canvas.width;
    const ch = canvas.height;
    ctx.clearRect(0, 0, cw, ch);

    if (img && img.complete && img.naturalWidth > 0) {
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const nw = img.naturalWidth * scale;
      const nh = img.naturalHeight * scale;
      const cx = (cw - nw) / 2;
      const cy = (ch - nh) / 2;

      ctx.drawImage(img, cx, cy, nw, nh);
    }
  }, []);

  useEffect(() => {
    drawFrame(currentFrame);
  }, [currentFrame, imagesLoadedCount, drawFrame]);

  // Resize handler
  useEffect(() => {
    const onResize = () => drawFrame(currentFrame);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [currentFrame, drawFrame]);



  // 5. Wheel Event Handler
  const handleWheel = (e: React.WheelEvent) => {
    const scrollStep = e.deltaY * 0.12; // smooth scrolling sensitivity adjusted for 224 frames
    setCurrentFrame((prev) => {
      let next = prev + scrollStep;
      if (next < 1) next = 1;
      if (next > TOTAL_FRAMES) next = TOTAL_FRAMES;
      return next;
    });
  };

  // 6. Horizontal Mouse Drag / Touch Swipe gesture
  const handleStartDrag = (clientX: number) => {
    isDragging.current = true;
    startX.current = clientX;
    startFrameOnDrag.current = currentFrame;
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging.current) return;
    const deltaX = clientX - startX.current;
    
    // Drag sensitivity
    const dragSensitivity = 6;
    const frameOffset = deltaX / dragSensitivity;

    setCurrentFrame(() => {
      let next = startFrameOnDrag.current + frameOffset;
      if (next < 1) next = 1;
      if (next > TOTAL_FRAMES) next = TOTAL_FRAMES;
      return next;
    });
  };

  const handleEndDrag = () => {
    isDragging.current = false;
  };

  const handleSectionSelect = (sec: Section) => {

    const start = currentFrame;
    const end = sec.startFrame;
    const duration = 900; // ms
    const startTime = performance.now();

    const animateScroll = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // easeInOutCubic
      const ease = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      const frameVal = start + (end - start) * ease;
      setCurrentFrame(frameVal);

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  };

  return (
    <div
      style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: 'var(--color-bg)' }}
      onMouseMove={(e) => handleDragMove(e.clientX)}
      onMouseUp={handleEndDrag}
      onMouseLeave={handleEndDrag}
      onTouchMove={(e) => {
        if (e.touches.length > 0) {
          handleDragMove(e.touches[0].clientX);
        }
      }}
      onTouchEnd={handleEndDrag}
    >
      {/* Subtle Tech Cyber Grid */}
      <div className="medical-grid"></div>

      {/* Hospital Top Navigation branding HUD */}
      <header className="glass-panel header-bar" style={{ opacity: hudVisible ? 1 : 0.1, pointerEvents: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity style={{ color: 'var(--color-cyan)', width: '22px', height: '22px' }} />
          <h1 className="logo-title" style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>
            SRIKARA <span style={{ color: 'var(--color-cyan)' }}>HOSPITALS</span>
          </h1>
        </div>
        <div style={{ width: '1px', height: '18px', background: 'var(--color-glass-border)' }}></div>
        <span className="header-subtitle">
          <ShieldCheck size={12} style={{ color: 'var(--color-cyan)' }} />
          360° Robotic Anatomy
        </span>
      </header>

      {/* Futuristic HUD Toggle Button in Top-Right */}
      <button 
        className="glass-panel hud-toggle-btn"
        onClick={() => setHudVisible(!hudVisible)}
        title={hudVisible ? "Switch to Zen Art Mode (Clean View)" : "Switch to Diagnostic HUD Mode"}
      >
        {hudVisible ? <EyeOff size={18} /> : <Eye size={18} />}
        <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.05em' }}>
          {hudVisible ? "HIDE HUD" : "SHOW HUD"}
        </span>
      </button>

      {/* Swipe/Scroll Instruction Tip Overlay */}
      {hudVisible && (
        <div className="swipe-tip">
          <Activity size={14} className="pulse-icon" style={{ color: 'var(--color-cyan)' }} />
          <span>SCROLL OR DRAG TO SCAN GLOWING ANATOMY</span>
        </div>
      )}

      {/* Full-Screen Rendering Canvas Container */}
      <div
        className="canvas-container"
        onWheel={handleWheel}
        onMouseDown={(e) => handleStartDrag(e.clientX)}
        onTouchStart={(e) => {
          if (e.touches.length > 0) {
            handleStartDrag(e.touches[0].clientX);
          }
        }}
      >
        <canvas ref={canvasRef} className="anatomy-canvas" />
      </div>

      {/* Floating Widgets Container - Controlled by hudVisible */}
      <div style={{ opacity: hudVisible ? 1 : 0, pointerEvents: hudVisible ? 'auto' : 'none', transition: 'opacity 0.4s ease' }}>
        {/* Vertical Navigation HUD Sidebar */}
        <AnatomyHUD
          currentFrame={currentFrame}
          activeSectionId={activeSectionId}
          onSectionSelect={handleSectionSelect}
        />

        {/* Right clinical detail slide-in overlay */}
        <InfoCard activeSectionId={activeSectionId} />


      </div>
    </div>
  );
}
