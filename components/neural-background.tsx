"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
}

const COLOR = "94, 234, 212";
const CONNECTION_DISTANCE = 150;
const MOUSE_RADIUS = 200;
const MAX_NODES = 80;
/** Max resting speed (px/frame); initial velocities are within this. */
const BASE_SPEED = 0.36;
/** One node per this many CSS px² of viewport, capped at MAX_NODES. */
const AREA_PER_NODE = 16000;

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes: Node[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let mouseX = -1000;
    let mouseY = -1000;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(MAX_NODES, Math.round((width * height) / AREA_PER_NODE));
      nodes.length = 0;
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.2,
        });
      }
    };

    const draw = (move: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (const node of nodes) {
        if (move) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;

          const dx = node.x - mouseX;
          const dy = node.y - mouseY;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_RADIUS && dist > 0) {
            const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
            node.vx += (dx / dist) * force * 0.02;
            node.vy += (dy / dist) * force * 0.02;
          }
          // Only damp the extra speed the cursor adds, so the field keeps drifting forever
          // (damping every frame unconditionally freezes all nodes within about a minute).
          if (Math.hypot(node.vx, node.vy) > BASE_SPEED) {
            node.vx *= 0.98;
            node.vy *= 0.98;
          }
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLOR}, ${node.opacity})`;
        ctx.fill();
      }

      ctx.lineWidth = 0.5;
      const maxSq = CONNECTION_DISTANCE * CONNECTION_DISTANCE;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxSq) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(${COLOR}, ${(1 - Math.sqrt(distSq) / CONNECTION_DISTANCE) * 0.15})`;
            ctx.stroke();
          }
        }
      }

      if (move) {
        ctx.lineWidth = 0.8;
        for (const node of nodes) {
          const dist = Math.hypot(node.x - mouseX, node.y - mouseY);
          if (dist < MOUSE_RADIUS) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = `rgba(${COLOR}, ${(1 - dist / MOUSE_RADIUS) * 0.3})`;
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      draw(true);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reducedMotion) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setup();
        if (reducedMotion) draw(false);
      }, 150);
    };
    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const onPointerLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    setup();
    if (reducedMotion) draw(false);
    else start();

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" aria-hidden="true" />;
}
