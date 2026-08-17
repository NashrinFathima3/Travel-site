import React, { useEffect, useRef } from 'react';
import { Destination } from '../types';

interface FlightScene3DProps {
  scrollProgress: number;
  activeDestination: Destination;
}

export const FlightScene3D: React.FC<FlightScene3DProps> = ({ scrollProgress }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameCount = 300;

  // Preload images
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const frameStr = (i + 1).toString().padStart(3, '0');
      img.src = `/frames/ezgif-frame-${frameStr}.jpg`;
      images.push(img);
    }
    imagesRef.current = images;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw first frame when it loads
    images[0].onload = () => {
      drawImageCentered(images[0], canvas, ctx);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      const frameIndex = Math.min(frameCount - 1, Math.floor(scrollProgress * frameCount));
      const currentImage = imagesRef.current[frameIndex];
      if (currentImage && currentImage.complete) {
        drawImageCentered(currentImage, canvas, ctx);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []); // Run once on mount

  // Update canvas on scroll progress change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Map scrollProgress (0 to 1) to frame index (0 to frameCount - 1)
    let frameIndex = Math.floor(scrollProgress * frameCount);
    frameIndex = Math.max(0, Math.min(frameCount - 1, frameIndex));

    const currentImage = imagesRef.current[frameIndex];
    if (currentImage && currentImage.complete) {
      // Use requestAnimationFrame for smoother rendering
      requestAnimationFrame(() => {
         drawImageCentered(currentImage, canvas, ctx);
      });
    }
  }, [scrollProgress]);

  const drawImageCentered = (img: HTMLImageElement, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
    if (!img.complete || img.naturalWidth === 0) return;
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    // We want the image to cover the screen entirely, so use Math.max for cover, Math.min for contain
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
  };

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-black">
      <canvas ref={canvasRef} className="w-full h-full object-cover" />
    </div>
  );
};
