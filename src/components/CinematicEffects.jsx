
import React, { useEffect, useRef } from 'react';

export default function CinematicEffects() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    let animationId;
    let particles = [];

    const mouse = { x: -1000, y: -1000 };

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const createParticles = () => {
      particles = Array.from({ length: 110 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.3 + Math.random() * 1.7,
        radius: 0.7 + Math.random() * 2,
        speed: 0.15 + Math.random() * 0.55,
        drift: (Math.random() - 0.5) * 0.5,
        alpha: 0.2 + Math.random() * 0.65,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        const dx = (mouse.x - width / 2) * 0.0008 * p.z;
        const dy = (mouse.y - height / 2) * 0.0008 * p.z;

        const x = p.x - dx;
        const y = p.y - dy;

        const glow = ctx.createRadialGradient(
          x, y, 0,
          x, y, p.radius * 7 * p.z
        );

        glow.addColorStop(0, `rgba(255, 55, 75, ${p.alpha})`);
        glow.addColorStop(0.4, `rgba(190, 10, 35, ${p.alpha * 0.4})`);
        glow.addColorStop(1, 'rgba(100, 0, 20, 0)');

        ctx.beginPath();
        ctx.fillStyle = glow;
        ctx.arc(x, y, p.radius * 7 * p.z, 0, Math.PI * 2);
        ctx.fill();

        p.y -= p.speed * p.z;
        p.x += p.drift * p.z;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
      });

      if (!reducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    const handleMouseMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;

      document.documentElement.style.setProperty(
        '--mouse-x',
        `${event.clientX}px`
      );

      document.documentElement.style.setProperty(
        '--mouse-y',
        `${event.clientY}px`
      );

      const portrait = document.querySelector('.portrait-frame');

      if (portrait && window.innerWidth > 680) {
        const rect = portrait.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const rotateY = ((event.clientX - centerX) / rect.width) * 12;
        const rotateX = -((event.clientY - centerY) / rect.height) * 12;

        portrait.style.transform =
          `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      }
    };

    const resetPortrait = () => {
      const portrait = document.querySelector('.portrait-frame');
      if (portrait) portrait.style.transform = '';
      mouse.x = -1000;
      mouse.y = -1000;
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('blur', resetPortrait);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('blur', resetPortrait);
    };
  }, []);

  return (
    <div className="cinematic-effects" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="smoke-layer smoke-one" />
      <div className="smoke-layer smoke-two" />
      <div className="smoke-layer smoke-three" />
      <div className="mouse-glow" />
    </div>
  );
}
