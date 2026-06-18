import { useEffect, useRef } from 'react';

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointsRef = useRef<Array<{ x: number; y: number; t: number }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = performance.now();
      pointsRef.current = pointsRef.current.filter((p) => now - p.t < 1200);

      for (let i = 0; i < pointsRef.current.length; i++) {
        const p = pointsRef.current[i];
        const age = (now - p.t) / 1200;
        ctx.beginPath();
        ctx.fillStyle = `rgba(0,255,224,${1 - age})`;
        ctx.arc(p.x, p.y, 6 * (1 - age) + 1, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);

    function onMove(e: MouseEvent) {
      pointsRef.current.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    }
    window.addEventListener('mousemove', onMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-canvas" />;
}
