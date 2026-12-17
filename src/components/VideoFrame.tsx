import { useEffect, useRef, useState } from 'react';

interface VideoFrameProps {
  timestamp: number;
  alt: string;
  className?: string;
  cropFocus?: 'bottle' | 'full' | 'cap' | 'base' | 'caustics' | 'ring';
}

/**
 * Renders a crisp high-resolution frame captured directly from /serum-video.mp4
 * so editorial and showcase views remain 100% faithful to the actual bottle.
 */
export function VideoFrame({
  timestamp,
  alt,
  className = '',
  cropFocus = 'full',
}: VideoFrameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    const video = document.createElement('video');
    video.src = '/serum-video.mp4';
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.crossOrigin = 'anonymous';

    const drawFrame = () => {
      if (!active) return;
      const canvas = canvasRef.current;
      if (!canvas || video.videoWidth === 0 || video.videoHeight === 0) return;

      const vw = video.videoWidth;
      const vh = video.videoHeight;

      // Define source crop rectangle to highlight specific parts of the bottle
      let sx = 0;
      let sy = 0;
      let sw = vw;
      let sh = vh;

      if (cropFocus === 'bottle') {
        sx = vw * 0.42;
        sy = vh * 0.01;
        sw = vw * 0.56;
        sh = vh * 0.98;
      } else if (cropFocus === 'cap') {
        sx = vw * 0.56;
        sy = vh * 0.08;
        sw = vw * 0.32;
        sh = vh * 0.54;
      } else if (cropFocus === 'base') {
        sx = vw * 0.44;
        sy = vh * 0.34;
        sw = vw * 0.48;
        sh = vh * 0.58;
      } else if (cropFocus === 'caustics') {
        sx = vw * 0.02;
        sy = vh * 0.52;
        sw = vw * 0.54;
        sh = vh * 0.46;
      } else if (cropFocus === 'ring') {
        sx = vw * 0.34;
        sy = vh * 0.04;
        sw = vw * 0.32;
        sh = vh * 0.56;
      }

      canvas.width = Math.round(sw);
      canvas.height = Math.round(sh);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
        setLoaded(true);
      }
    };

    const onLoadedData = () => {
      const clampedTime = Math.min(
        Math.max(timestamp, 0.05),
        Math.max((video.duration || 7.5) - 0.1, 0.1)
      );
      video.currentTime = clampedTime;
    };

    const onSeeked = () => {
      drawFrame();
      video.src = '';
    };

    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('seeked', onSeeked);
    video.load();

    return () => {
      active = false;
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('seeked', onSeeked);
      video.src = '';
    };
  }, [timestamp, cropFocus]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={`block transition-opacity duration-700 ${
        loaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  );
}

