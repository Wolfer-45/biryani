"use client";

import { useRef, useEffect, useState, useCallback } from "react";

export const useFrameAnimation = (
  canvasRef: React.RefObject<HTMLCanvasElement>,
  frameCount: number,
  getFrameUrl: (frame: number) => string
) => {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const isPreloadingRef = useRef(false);

  const preloadImages = useCallback(async () => {
    if (isPreloadingRef.current || imagesRef.current.length > 0) return;
    isPreloadingRef.current = true;

    const promises: Promise<void>[] = [];
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      imagesRef.current[i] = img;

      const promise = new Promise<void>((resolve) => {
        img.onload = () => {
          loadedCount++;
          setProgress((loadedCount / frameCount) * 100);
          resolve();
        };
        img.onerror = () => {
          // even on error, we resolve to not block loading
          loadedCount++;
          setProgress((loadedCount / frameCount) * 100);
          resolve();
        };
      });
      promises.push(promise);
    }

    await Promise.all(promises);
    isPreloadingRef.current = false;
    setIsLoaded(true);
  }, [frameCount, getFrameUrl]);

  const drawFrame = useCallback((frame: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[frame];
    if (!canvas || !ctx || !img || !img.complete || img.naturalHeight === 0) return;

    // Scale image to fit canvas while maintaining aspect ratio
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
  }, [canvasRef]);

  useEffect(() => {
    preloadImages();
  }, [preloadImages]);

  useEffect(() => {
    if (!isLoaded) return;
    
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(frameRef.current);
    }
    
    const handleScroll = () => {
        const scrollFraction = window.scrollY / window.innerHeight;
        const frameIndex = Math.min(
            frameCount - 1,
            Math.max(0, Math.floor(scrollFraction * (frameCount -1)))
        );

        if (frameIndex !== frameRef.current) {
            frameRef.current = frameIndex;
            requestAnimationFrame(() => drawFrame(frameIndex));
        }
    };
    
    const handleResize = () => {
        if(canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            drawFrame(frameRef.current);
        }
    }

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [isLoaded, frameCount, drawFrame, canvasRef]);

  return { progress, isLoaded };
};
