import { useRef, useEffect, useCallback } from 'react';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const particlesRef = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);
  const idleTimerRef = useRef<number>(0);
  const frameCountRef = useRef(0);

  const initParticles = useCallback((width: number, height: number) => {
    const count = Math.min(80, Math.floor((width * height) / 12000));
    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      particles.push({
        x, y,
        originX: x,
        originY: y,
        vx: 0,
        vy: 0,
      });
    }
    return particles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      particlesRef.current = initParticles(width, height);
    };

    resize();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
      idleTimerRef.current = 0;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', resize);

    const G = 0.5;
    const mass = 1000;
    const springK = 0.02;
    const friction = 0.96;
    const ambientSpeed = 0.05;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const mouse = mouseRef.current;
      const particles = particlesRef.current;

      idleTimerRef.current++;
      const isIdle = idleTimerRef.current > 120;
      const centerX = width / 2;
      const centerY = height / 2;

      frameCountRef.current++;

      for (const p of particles) {
        let fx = 0;
        let fy = 0;

        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist > 1 && dist < 300) {
            const force = (G * mass) / (dist * dist + 100);
            const angle = Math.atan2(dy, dx);

            fx += Math.cos(angle) * force * 2;
            fy += Math.sin(angle) * force * 2;

            const orbitSpeed = (300 - dist) / 300 * 0.02;
            fx += -Math.sin(angle) * orbitSpeed * dist;
            fy += Math.cos(angle) * orbitSpeed * dist;
          }
        } else if (isIdle) {
          const dx = centerX - p.x;
          const dy = centerY - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 1) {
            const angle = Math.atan2(dy, dx);
            const perpAngle = angle + Math.PI / 2;
            const speed = ambientSpeed * (dist / (width / 2));
            fx += Math.cos(perpAngle) * speed * 30;
            fy += Math.sin(perpAngle) * speed * 30;
          }
        }

        const springX = -springK * (p.x - p.originX);
        const springY = -springK * (p.y - p.originY);
        fx += springX;
        fy += springY;

        p.vx = (p.vx + fx) * friction;
        p.vy = (p.vy + fy) * friction;
        p.x += p.vx;
        p.y += p.vy;

        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));
      }

      const proximity = 100;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < proximity) {
            const alpha = (1 - dist / proximity) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 109, 98, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 109, 98, 0.6)';
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', resize);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
