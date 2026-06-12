import React, { useRef, useEffect } from 'react';

export const DotField = ({
  dotRadius = 1.6,
  dotSpacing = 14,
  cursorRadius = 240,
  cursorForce = 0.05,
  bulgeOnly = false,
  bulgeStrength = 43,
  glowRadius = 160,
  sparkle = true,
  waveAmplitude = 17,
  gradientFrom = 'rgba(99, 102, 241, 0.5)',
  gradientTo = 'rgba(168, 85, 247, 0.5)',
  glowColor = 'rgba(99, 102, 241, 0.15)'
}) => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const handleResize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    handleResize();

    const draw = () => {
      timeRef.current += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cols = Math.ceil(canvas.width / dotSpacing);
      const rows = Math.ceil(canvas.height / dotSpacing);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          let x = i * dotSpacing;
          let y = j * dotSpacing;

          // Wave effect
          if (waveAmplitude > 0) {
            y += Math.sin(timeRef.current + i * 0.2) * waveAmplitude;
          }

          const dx = x - mouseRef.current.x;
          const dy = y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          let displayX = x;
          let displayY = y;
          let scale = 1;

          if (dist < cursorRadius) {
            const force = (cursorRadius - dist) / cursorRadius;
            
            if (bulgeOnly) {
              const angle = Math.atan2(dy, dx);
              const push = force * bulgeStrength;
              displayX += Math.cos(angle) * push;
              displayY += Math.sin(angle) * push;
            } else {
              displayX += dx * force * cursorForce;
              displayY += dy * force * cursorForce;
            }
            
            scale = 1 + force * 0.5;
          }

          // Sparkle effect
          if (sparkle) {
            const s = Math.sin(timeRef.current * 2 + i * j) * 0.5 + 0.5;
            if (s > 0.98) scale *= 1.5;
          }

          const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
          gradient.addColorStop(0, gradientFrom);
          gradient.addColorStop(1, gradientTo);

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(displayX, displayY, dotRadius * scale, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Cursor Glow
      if (mouseRef.current.x !== -1000) {
        const glow = ctx.createRadialGradient(
          mouseRef.current.x, mouseRef.current.y, 0,
          mouseRef.current.x, mouseRef.current.y, glowRadius
        );
        glow.addColorStop(0, glowColor);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [dotRadius, dotSpacing, cursorRadius, cursorForce, bulgeOnly, bulgeStrength, glowRadius, sparkle, waveAmplitude]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block"
      style={{ background: 'transparent' }}
    />
  );
};
