import React, { useRef, useEffect } from 'react';

export const ColorBends = ({
  color = '#c4bccc',
  speed = 0.2,
  frequency = 1.0,
  noise = 0.15,
  bandWidth = 0.14,
  rotation = 90,
  fadeTop = 0.75,
  iterations = 1,
  intensity = 1.3
}) => {
  const canvasRef = useRef(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const handleResize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const draw = () => {
      timeRef.current += speed * 0.05;
      const { width, height } = canvas;
      
      ctx.clearRect(0, 0, width, height);

      // Simple implementation of "Color Bends" using overlapping sine waves
      // to mimic the behavior of the react-bits component.
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.translate(-width / 2, -height / 2);

      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, color);
      grad.addColorStop(1, 'transparent');

      ctx.globalAlpha = intensity;
      ctx.fillStyle = grad;

      for (let i = 0; i < iterations; i++) {
        const offset = i * (Math.PI / iterations);
        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 10) {
          const y = height / 2 + 
            Math.sin(x * 0.005 * frequency + timeRef.current + offset) * (height * 0.2) +
            Math.cos(x * 0.002 * frequency - timeRef.current * 0.5) * (height * 0.1);
          
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.fill();
      }

      // Noise effect
      if (noise > 0) {
        ctx.globalAlpha = noise;
        for (let j = 0; j < 1000; j++) {
          const nx = Math.random() * width;
          const ny = Math.random() * height;
          ctx.fillStyle = 'rgba(255,255,255,0.1)';
          ctx.fillRect(nx, ny, 1, 1);
        }
      }

      ctx.restore();

      // Fade top
      if (fadeTop > 0) {
        const fadeGrad = ctx.createLinearGradient(0, 0, 0, height);
        fadeGrad.addColorStop(0, `rgba(0,0,0,${fadeTop})`);
        fadeGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = fadeGrad;
        ctx.globalCompositeOperation = 'destination-in';
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = 'source-over';
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [color, speed, frequency, noise, bandWidth, rotation, fadeTop, iterations, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block absolute inset-0 pointer-events-none"
    />
  );
};
