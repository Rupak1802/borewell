import React, { useEffect, useRef } from 'react';

const TOTAL_FRAMES = 300;

function getFrameUrl(index) {
  const num = String(index).padStart(3, '0');
  return `/frames/ezgif-frame-${num}.jpg`;
}

export default function RigAnatomyBackground() {
  const canvasRef = useRef(null);
  const imagesRef = useRef(new Array(TOTAL_FRAMES + 1));
  const targetFrameRef = useRef(1);
  const currentFrameRef = useRef(1);
  const lastDrawnFrameRef = useRef(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const drawImageCover = (img) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      // End-to-end screen fill based on device viewport
      const scale = Math.max(cw / iw, ch / ih);
      const nw = iw * scale;
      const nh = ih * scale;
      const nx = (cw - nw) / 2;
      const ny = (ch - nh) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, nx, ny, nw, nh);
    };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const frameIdx = Math.round(currentFrameRef.current);
      const img = imagesRef.current[frameIdx] || imagesRef.current[1];
      if (img) drawImageCover(img);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Load frame 1 immediately
    const firstImg = new Image();
    firstImg.src = getFrameUrl(1);
    firstImg.onload = () => {
      imagesRef.current[1] = firstImg;
      drawImageCover(firstImg);
    };

    // Preload remaining 299 frames progressively
    let nextToLoad = 2;
    const loadBatch = () => {
      const batchEnd = Math.min(nextToLoad + 15, TOTAL_FRAMES);
      for (let i = nextToLoad; i <= batchEnd; i++) {
        const img = new Image();
        img.src = getFrameUrl(i);
        img.onload = () => {
          imagesRef.current[i] = img;
        };
      }
      nextToLoad = batchEnd + 1;
      if (nextToLoad <= TOTAL_FRAMES) {
        setTimeout(loadBatch, 60);
      }
    };
    loadBatch();

    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0
          ? Math.min(Math.max(window.scrollY / docHeight, 0), 1)
          : 0;
      targetFrameRef.current = 1 + progress * (TOTAL_FRAMES - 1);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Smooth interpolation loop
    let rafId;
    const renderLoop = () => {
      currentFrameRef.current +=
        (targetFrameRef.current - currentFrameRef.current) * 0.16;
      const frameIdx = Math.min(
        TOTAL_FRAMES,
        Math.max(1, Math.round(currentFrameRef.current))
      );

      if (frameIdx !== lastDrawnFrameRef.current) {
        const img = imagesRef.current[frameIdx];
        if (img && img.complete && img.naturalWidth > 0) {
          drawImageCover(img);
          lastDrawnFrameRef.current = frameIdx;
        }
      }
      rafId = window.requestAnimationFrame(renderLoop);
    };
    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100dvh',
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        backgroundColor: '#e2e8f0',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
    </div>
  );
}
