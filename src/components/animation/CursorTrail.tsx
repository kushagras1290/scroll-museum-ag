"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export default function CursorTrail({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W: number, H: number;
    let animId: number;
    let mx = -9999, my = -9999;
    let tx = -9999, ty = -9999;

    const particles: {x: number, y: number, life: number, maxLife: number, size: number}[] = [];

    function resize() {
      W = canvas!.width = window.innerWidth;
      H = canvas!.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function onMouseMove(e: MouseEvent) {
      mx = e.clientX;
      my = e.clientY;
      if (tx === -9999) { tx = mx; ty = my; }
    }
    window.addEventListener("mousemove", onMouseMove);

    function onTouchMove(e: TouchEvent) {
      if (e.touches.length > 0) {
        mx = e.touches[0].clientX;
        my = e.touches[0].clientY;
        if (tx === -9999) { tx = mx; ty = my; }
      }
    }
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    function draw() {
      animId = requestAnimationFrame(draw);
      ctx!.clearRect(0, 0, W, H);

      if (tx !== -9999 && mx !== -9999) {
        tx += (mx - tx) * 0.15;
        ty += (my - ty) * 0.15;
        
        const dx = mx - tx;
        const dy = my - ty;
        const dist = Math.sqrt(dx*dx + dy*dy);
        
        if (dist > 2 && Math.random() > 0.4) {
          particles.push({
            x: tx + (Math.random() - 0.5) * 10,
            y: ty + (Math.random() - 0.5) * 10,
            life: 1,
            maxLife: Math.random() * 20 + 20,
            size: Math.random() * 3 + 1
          });
        }
      }

      if (tx !== -9999) {
        ctx!.beginPath();
        ctx!.arc(tx, ty, 6, 0, Math.PI * 2);
        ctx!.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx!.fill();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life--;
        if (p.life <= -p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const progress = Math.max(0, 1 + p.life / p.maxLife);
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size * progress, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(212, 175, 55, ${progress * 0.5})`;
        ctx!.fill();
      }
    }
    
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={cn("pointer-events-none fixed inset-0 z-50", className)}
      aria-hidden="true"
    />
  );
}
