'use client';

import React, { useEffect, useRef } from 'react';

// Utils
const random = (min: number, max: number) => Math.random() * (max - min) + min;

class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  decay: number;

  constructor(x: number, y: number, color: string) {
    this.x = x;
    this.y = y;
    const angle = random(0, Math.PI * 2);
    const speed = random(2, 10);
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.alpha = 1;
    this.color = color;
    this.decay = random(0.015, 0.03);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vx *= 0.95; // friction
    this.vy *= 0.95;
    this.vy += 0.2; // gravity
    this.alpha -= this.decay;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

class Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  exploded: boolean;
  trail: { x: number; y: number }[] = [];
  w: number;
  h: number;

  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.x = random(w * 0.2, w * 0.8);
    this.y = h;
    this.vx = random(-2, 2);
    this.vy = random(-12, -18); // Launch speed
    this.color = `hsl(${random(0, 360)}, 100%, 50%)`;
    this.exploded = false;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.25; // gravity

    // Trail effect
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > 10) this.trail.shift();

    if (this.vy >= 0 || this.y < this.h * 0.2) {
      this.explode();
    }
  }

  explode() {
    this.exploded = true;
  }

  getParticles() {
      const particles: Particle[] = [];
      for (let i = 0; i < 80; i++) {
          particles.push(new Particle(this.x, this.y, this.color));
      }
      return particles;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (this.trail.length > 0) {
        ctx.moveTo(this.trail[0].x, this.trail[0].y);
        for (const point of this.trail) {
            ctx.lineTo(point.x, point.y);
        }
    } else {
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y - 5);
    }
    ctx.stroke();
    ctx.restore();
  }
}

const Fireworks: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let animationFrameId: number;

    const resizeHandler = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeHandler);

    const particles: Particle[] = [];
    const rockets: Rocket[] = [];
    const maxRockets = 3; 

    const loop = () => {
      animationFrameId = requestAnimationFrame(loop);
      
      // Semi-transparent clear for trails
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(0, 0, w, h);

      // Manage rockets
      if (rockets.length < maxRockets && Math.random() < 0.05) {
        rockets.push(new Rocket(w, h));
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        rockets[i].update();
        rockets[i].draw(ctx);
        if (rockets[i].exploded) {
          const newParticles = rockets[i].getParticles();
          particles.push(...newParticles);
          rockets.splice(i, 1);
        }
      }

      // Manage particles
      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw(ctx);
        if (particles[i].alpha <= 0) {
          particles.splice(i, 1);
        }
      }
    };

    loop();

    return () => {
      window.removeEventListener('resize', resizeHandler);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default Fireworks;
