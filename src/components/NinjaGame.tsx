import React, { useEffect, useRef } from 'react';

export default function NinjaGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let score = 0;
    
    // Ninja with higher resolution representation
    const ninja = { x: 50, y: 150, size: 40, dy: 0, jumping: false };
    const obstacles: { x: number, y: number, w: number, h: number }[] = [];

    const drawNinja = (x: number, y: number, size: number) => {
      ctx.fillStyle = '#22c55e'; // Green ninja
      // Body
      ctx.fillRect(x, y, size, size);
      // Head
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(x + size/4, y - size/2, size/2, size/2);
      // Eye band
      ctx.fillStyle = 'black';
      ctx.fillRect(x + size/4, y - size/2 + size/6, size/2, size/6);
    };

    const gameLoop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Ninja physics
      ninja.dy += 0.8;
      ninja.y += ninja.dy;
      if (ninja.y > 150) { ninja.y = 150; ninja.dy = 0; ninja.jumping = false; }
      
      drawNinja(ninja.x, ninja.y, ninja.size);

      // Obstacles
      if (Math.random() < 0.02) obstacles.push({ x: canvas.width, y: 170, w: 30, h: 30 });
      obstacles.forEach((o, i) => {
        o.x -= 6;
        ctx.fillStyle = '#ef4444'; // Red obstacle
        ctx.fillRect(o.x, o.y, o.w, o.h);
        if (o.x + o.w < 0) { obstacles.splice(i, 1); score++; }
        if (o.x < ninja.x + ninja.size && o.x + o.w > ninja.x && o.y < ninja.y + ninja.size && o.y + o.h > ninja.y) {
          score = 0; // Reset on collision
        }
      });

      ctx.fillStyle = 'white';
      ctx.font = '20px monospace';
      ctx.fillText(`Score: ${score}`, 10, 30);
      animationFrameId = requestAnimationFrame(gameLoop);
    };

    const handleJump = (e: KeyboardEvent) => { 
      if (e.code === 'Space' && !ninja.jumping) { 
        ninja.dy = -14; 
        ninja.jumping = true; 
      } 
    };
    window.addEventListener('keydown', handleJump);
    gameLoop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleJump);
    };
  }, []);

  return <canvas ref={canvasRef} width={800} height={250} className="bg-zinc-900 border-4 border-zinc-700 rounded-2xl shadow-inner" />;
}
