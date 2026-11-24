import React, { useEffect, useRef } from 'react';

export default function CosmicBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener('resize', handleResize);

    // Mouse parallax tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX - width / 2) * 0.04;
      targetMouseY = (e.clientY - height / 2) * 0.04;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Stars setup
    const starCount = Math.floor((width * height) / 7000);
    const starColors = [
      '#ffffff',
      '#dbeafe',
      '#93c5fd',
      '#60a5fa',
      '#2c67ed',
      '#38bdf8',
      '#c084fc',
    ];

    let stars = [];

    const initStars = () => {
      stars = [];
      for (let i = 0; i < Math.max(120, starCount); i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.6 + 0.4,
          color: starColors[Math.floor(Math.random() * starColors.length)],
          alpha: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.03 + 0.008,
          phase: Math.random() * Math.PI * 2,
          layer: Math.random() * 0.8 + 0.2, // depth layer for parallax
        });
      }
    };

    initStars();

    // Shooting stars / Meteors
    let meteors = [];

    const spawnMeteor = () => {
      const startX = Math.random() * width * 1.2;
      const startY = Math.random() * (height * 0.4);
      const length = Math.random() * 80 + 50;
      const speed = Math.random() * 9 + 7;
      const angle = (Math.PI / 4) + (Math.random() * 0.2 - 0.1); // ~45 degrees

      meteors.push({
        x: startX,
        y: startY,
        length,
        speed,
        angle,
        opacity: 1,
        life: 0,
        maxLife: Math.random() * 45 + 35,
      });
    };

    // Meteor interval
    let meteorTimer = 0;
    const meteorInterval = 140; // frames between possible meteors

    // Render loop
    const render = () => {
      // Smooth mouse easing
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Draw Stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.phase += star.twinkleSpeed;
        const currentAlpha = Math.max(
          0.1,
          star.alpha + Math.sin(star.phase) * 0.35
        );

        const currentX = star.x + mouseX * star.layer;
        const currentY = star.y + mouseY * star.layer;

        // Wrap around edges gracefully
        const wrappedX = (currentX + width) % width;
        const wrappedY = (currentY + height) % height;

        ctx.save();
        ctx.beginPath();
        ctx.arc(wrappedX, wrappedY, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = currentAlpha;
        
        // Add subtle bloom glow to bigger stars
        if (star.radius > 1.3) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = star.color;
        }

        ctx.fill();
        ctx.restore();
      }

      // Check and spawn meteors
      meteorTimer++;
      if (meteorTimer > meteorInterval && Math.random() < 0.3) {
        spawnMeteor();
        meteorTimer = 0;
      }

      // Draw Meteors
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x -= Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;
        m.life++;

        const currentOpacity = 1 - m.life / m.maxLife;

        if (currentOpacity <= 0) {
          meteors.splice(i, 1);
          continue;
        }

        ctx.save();
        const tailX = m.x + Math.cos(m.angle) * m.length;
        const tailY = m.y - Math.sin(m.angle) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${currentOpacity})`);
        grad.addColorStop(0.2, `rgba(44, 103, 237, ${currentOpacity * 0.85})`);
        grad.addColorStop(0.7, `rgba(56, 189, 248, ${currentOpacity * 0.4})`);
        grad.addColorStop(1, 'rgba(44, 103, 237, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#2c67ed';

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Meteor Head Spark
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#38bdf8';
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Deep Space Radial Nebula Gradients */}
      <div 
        className="absolute top-[-10%] right-[-10%] w-[650px] h-[650px] rounded-full blur-[140px] opacity-25 pointer-events-none animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, #2c67ed 0%, rgba(44, 103, 237, 0.05) 70%, transparent 100%)' }}
      />
      <div 
        className="absolute top-[35%] left-[-15%] w-[600px] h-[600px] rounded-full blur-[150px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6366f1 0%, rgba(56, 189, 248, 0.05) 70%, transparent 100%)' }}
      />
      <div 
        className="absolute bottom-[-10%] right-[15%] w-[700px] h-[700px] rounded-full blur-[160px] opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2c67ed 0%, rgba(139, 92, 246, 0.05) 75%, transparent 100%)' }}
      />
      <div 
        className="absolute top-[75%] left-[25%] w-[450px] h-[450px] rounded-full blur-[130px] opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #38bdf8 0%, rgba(44, 103, 237, 0.02) 70%, transparent 100%)' }}
      />

      {/* Interactive Stars & Meteors Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
}
