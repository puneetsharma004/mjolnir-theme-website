import { useEffect, useRef, useState, useCallback } from 'react';
import { useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const TOTAL_FRAMES = 174;
const PRELOAD_RADIUS = 10; // Load 10 frames ahead and behind

export default function FrameSequence() {
  const canvasRef = useRef(null);
  const imageCache = useRef(new Map());
  const currentFrameRef = useRef(1);
  const requestRef = useRef();

  // Track scroll progress
  const { scrollYProgress } = useScroll();
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, TOTAL_FRAMES]);

  // Load a single image and store in cache
  const preloadImage = (index) => {
    if (imageCache.current.has(index)) return;
    
    const img = new Image();
    const paddedIndex = index.toString().padStart(3, '0');
    img.src = `/frames/ezgif-frame-${paddedIndex}.png`;
    imageCache.current.set(index, img);
  };

  // Preload frames around the current index
  const updatePreloadQueue = useCallback((currentIndex) => {
    // Preload current, then radius around it
    preloadImage(currentIndex);
    
    for (let i = 1; i <= PRELOAD_RADIUS; i++) {
      if (currentIndex + i <= TOTAL_FRAMES) preloadImage(currentIndex + i);
      if (currentIndex - i > 0) preloadImage(currentIndex - i);
    }
  }, []);

  // Draw the current frame to canvas
  const drawFrame = useCallback(() => {
    const index = currentFrameRef.current;
    const img = imageCache.current.get(index);
    
    if (img && img.complete && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const imgRatio = img.width / img.height;
      const canvasRatio = canvas.width / canvas.height;
      
      let drawWidth, drawHeight, offsetX, offsetY;
      
      if (canvasRatio > imgRatio) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgRatio;
        offsetY = 0;
        offsetX = (canvas.width - drawWidth) / 2;
      }
      
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }
    
    requestRef.current = requestAnimationFrame(drawFrame);
  }, []);

  // Set up initial preload and animation loop
  useEffect(() => {
    // Initial preload for first batch
    for (let i = 1; i <= PRELOAD_RADIUS * 2; i++) {
      if (i <= TOTAL_FRAMES) preloadImage(i);
    }
    
    requestRef.current = requestAnimationFrame(drawFrame);
    
    return () => cancelAnimationFrame(requestRef.current);
  }, [drawFrame]);

  // Update current frame based on scroll
  useMotionValueEvent(frameIndex, 'change', (latest) => {
    const nextIndex = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(latest)));
    if (currentFrameRef.current !== nextIndex) {
      currentFrameRef.current = nextIndex;
      updatePreloadQueue(nextIndex);
    }
  });

  return (
    <div className="fixed inset-0 w-full h-screen pointer-events-none z-0 bg-brand-bg">
      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/60 via-transparent to-brand-bg/80" />
    </div>
  );
}
