import { useEffect, useRef } from 'react';
import { audioEngine } from '../utils/audioEngine';

interface GalaxyBackgroundProps {
  currentScene: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  dx: number;
  dy: number;
  opacity: number;
}

interface MagicalParticle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  type: 'heart' | 'petal' | 'sparkle';
  rotation: number;
  rotationSpeed: number;
  color: string;
  opacity: number;
  life: number;
}

interface Firework {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  startX: number;
  startY: number;
  distanceToTarget: number;
  distanceTraveled: number;
  coordinates: [number, number][];
  coordinateCount: number;
  angle: number;
  speed: number;
  acceleration: number;
  brightness: number;
}

interface FireworkParticle {
  x: number;
  y: number;
  coordinates: [number, number][];
  coordinateCount: number;
  angle: number;
  speed: number;
  friction: number;
  gravity: number;
  hue: number;
  brightness: number;
  decay: number;
  opacity: number;
}

export default function GalaxyBackground({ currentScene }: GalaxyBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, isOver: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Star configuration
    const maxStars = currentScene === 7 ? 400 : 200;
    const stars: Star[] = [];
    const colors = ['#ffffff', '#ffebff', '#e6f2ff', '#ffe3f1', '#fffae0'];

    const initStars = () => {
      stars.length = 0;
      for (let i = 0; i < maxStars; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.5 + 0.2,
          twinkleSpeed: 0.005 + Math.random() * 0.015,
          phase: Math.random() * Math.PI * 2,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };
    initStars();

    // Shooting stars
    const shootingStars: ShootingStar[] = [];
    const addShootingStar = () => {
      if (Math.random() > 0.003) return; // Rare occurrence
      const startX = Math.random() * width * 0.7;
      const startY = Math.random() * height * 0.4;
      const angle = Math.PI / 6 + Math.random() * (Math.PI / 12); // Diagonal down-right
      const speed = 10 + Math.random() * 8;
      shootingStars.push({
        x: startX,
        y: startY,
        length: 80 + Math.random() * 100,
        speed: speed,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        opacity: 1,
      });
    };

    // Magical effects: hearts, rose petals, sparkles (Unlocked from Scene 3 onwards)
    const magicalParticles: MagicalParticle[] = [];
    const addMagicalParticle = () => {
      if (currentScene < 3) return;
      
      // Control emission density based on active scene
      const probability = currentScene === 3 ? 0.2 : 0.08;
      if (Math.random() > probability) return;

      const types: ('heart' | 'petal' | 'sparkle')[] = ['heart', 'petal', 'sparkle'];
      const type = types[Math.floor(Math.random() * types.length)];
      
      let color = '';
      if (type === 'heart') {
        color = `rgba(${220 + Math.floor(Math.random() * 35)}, ${60 + Math.floor(Math.random() * 40)}, ${90 + Math.floor(Math.random() * 40)}, `;
      } else if (type === 'petal') {
        color = `rgba(${230 + Math.floor(Math.random() * 25)}, ${90 + Math.floor(Math.random() * 50)}, ${110 + Math.floor(Math.random() * 50)}, `;
      } else {
        color = `rgba(${255}, ${215 + Math.floor(Math.random() * 40)}, ${0 + Math.floor(Math.random() * 100)}, `; // Gold/Sparkle
      }

      magicalParticles.push({
        x: Math.random() * width,
        y: height + 20,
        size: Math.random() * 10 + 6,
        speedX: (Math.random() - 0.5) * 1.5,
        speedY: -(Math.random() * 1.5 + 0.8),
        type,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.03,
        color,
        opacity: 1,
        life: 1.0,
      });
    };

    // Fireworks (Scene 7 only)
    const fireworks: Firework[] = [];
    const fireworkParticles: FireworkParticle[] = [];
    let fireworkTimer = 0;

    const createFirework = (sx: number, sy: number, tx: number, ty: number) => {
      // Gentle noise when a firework is spawned
      if (Math.random() > 0.4) {
        audioEngine.triggerFirework();
      }

      fireworks.push({
        x: sx,
        y: sy,
        targetX: tx,
        targetY: ty,
        startX: sx,
        startY: sy,
        distanceToTarget: Math.hypot(tx - sx, ty - sy),
        distanceTraveled: 0,
        coordinates: Array.from({ length: 3 }, () => [sx, sy]),
        coordinateCount: 3,
        angle: Math.atan2(ty - sy, tx - sx),
        speed: 2,
        acceleration: 1.05,
        brightness: Math.random() * 30 + 50,
      });
    };

    const createFireworkExplosion = (x: number, y: number) => {
      const particleCount = 70 + Math.floor(Math.random() * 40);
      const baseHue = Math.random() * 360; // Random beautiful starting color

      for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 1.5;
        fireworkParticles.push({
          x: x,
          y: y,
          coordinates: Array.from({ length: 5 }, () => [x, y]),
          coordinateCount: 5,
          angle: angle,
          speed: speed,
          friction: 0.95,
          gravity: 0.08,
          hue: (baseHue + Math.random() * 60 - 30) % 360, // cohesive shades
          brightness: Math.random() * 40 + 60,
          decay: 0.015 + Math.random() * 0.015,
          opacity: 1,
        });
      }
    };

    const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y + size / 4);
      ctx.bezierCurveTo(x, y - size / 2, x - size, y - size / 2, x - size, y + size / 4);
      ctx.bezierCurveTo(x - size, y + size * 0.7, x, y + size * 1.1, x, y + size * 1.3);
      ctx.bezierCurveTo(x, y + size * 1.1, x + size, y + size * 0.7, x + size, y + size / 4);
      ctx.bezierCurveTo(x + size, y - size / 2, x, y - size / 2, x, y + size / 4);
      ctx.closePath();
    };

    const drawPetal = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x - size, y - size / 2, x - size / 2, y - size * 1.2, x, y - size * 1.5);
      ctx.bezierCurveTo(x + size / 2, y - size * 1.2, x + size, y - size / 2, x, y);
      ctx.closePath();
    };

    // Render loop
    const render = () => {
      // Dynamic trail effect (gives stunning cinematic glow to moving components)
      ctx.fillStyle = 'rgba(10, 10, 22, 0.16)';
      ctx.fillRect(0, 0, width, height);

      // 1. Draw static background stars
      stars.forEach(star => {
        star.phase += star.twinkleSpeed;
        const opacity = 0.15 + (Math.sin(star.phase) + 1) * 0.42;

        ctx.fillStyle = star.color;
        ctx.globalAlpha = opacity;

        // Interactive mouse push
        let x = star.x;
        let y = star.y;
        if (mouseRef.current.isOver) {
          const dx = mouseRef.current.x - star.x;
          const dy = mouseRef.current.y - star.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            const force = (120 - dist) / 120;
            x -= (dx / dist) * force * 15;
            y -= (dy / dist) * force * 15;
          }
        }

        ctx.beginPath();
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      // 2. Add and draw shooting stars
      addShootingStar();
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += ss.dx;
        ss.y += ss.dy;
        ss.opacity -= 0.015;

        if (ss.opacity <= 0 || ss.x > width || ss.y > height) {
          shootingStars.splice(i, 1);
          continue;
        }

        const gradient = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.dx * 3, ss.y - ss.dy * 3);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${ss.opacity})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.dx * 3, ss.y - ss.dy * 3);
        ctx.stroke();
      }

      // 3. Draw magical floating particles (Hearts, Rose Petals, Sparkles)
      addMagicalParticle();
      for (let i = magicalParticles.length - 1; i >= 0; i--) {
        const p = magicalParticles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        p.life -= 0.003; // Slowly fade out as they float up
        p.opacity = p.life * 1.2;

        if (p.life <= 0 || p.y < -30) {
          magicalParticles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));
        ctx.fillStyle = `${p.color}${Math.max(0, Math.min(1, p.opacity))})`;

        if (p.type === 'heart') {
          drawHeart(ctx, 0, 0, p.size);
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(239, 68, 68, 0.4)';
          ctx.fill();
        } else if (p.type === 'petal') {
          drawPetal(ctx, 0, 0, p.size);
          ctx.fill();
        } else {
          // Draw sparkle
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 3, 0, Math.PI * 2);
          ctx.shadowBlur = 15;
          ctx.shadowColor = 'rgba(251, 191, 36, 0.6)';
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1.0;
      ctx.shadowBlur = 0; // Reset

      // 4. Render Fireworks (Scene 7 only)
      if (currentScene === 7) {
        fireworkTimer++;
        if (fireworkTimer % 45 === 0) { // launch firework
          const sx = Math.random() * width;
          const sy = height;
          const tx = Math.random() * width;
          const ty = Math.random() * height * 0.45 + 50; // top half
          createFirework(sx, sy, tx, ty);
        }

        // Update and draw rockets
        for (let i = fireworks.length - 1; i >= 0; i--) {
          const fw = fireworks[i];
          fw.speed *= fw.acceleration;
          const vx = Math.cos(fw.angle) * fw.speed;
          const vy = Math.sin(fw.angle) * fw.speed;
          fw.distanceTraveled = Math.hypot(fw.startX - fw.x, fw.startY - fw.y);

          if (fw.distanceTraveled >= fw.distanceToTarget) {
            createFireworkExplosion(fw.targetX, fw.targetY);
            fireworks.splice(i, 1);
            continue;
          }

          fw.x += vx;
          fw.y += vy;

          fw.coordinates.pop();
          fw.coordinates.unshift([fw.x, fw.y]);

          ctx.beginPath();
          ctx.moveTo(fw.coordinates[fw.coordinates.length - 1][0], fw.coordinates[fw.coordinates.length - 1][1]);
          ctx.lineTo(fw.x, fw.y);
          ctx.strokeStyle = `hsla(${Math.random() * 360}, 100%, ${fw.brightness}%, 0.8)`;
          ctx.lineWidth = 2.0;
          ctx.stroke();
        }

        // Update and draw explosion particles
        for (let i = fireworkParticles.length - 1; i >= 0; i--) {
          const p = fireworkParticles[i];
          p.speed *= p.friction;
          p.x += Math.cos(p.angle) * p.speed;
          p.y += Math.sin(p.angle) * p.speed + p.gravity;
          p.opacity -= p.decay;

          if (p.opacity <= 0) {
            fireworkParticles.splice(i, 1);
            continue;
          }

          p.coordinates.pop();
          p.coordinates.unshift([p.x, p.y]);

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(p.coordinates[p.coordinates.length - 1][0], p.coordinates[p.coordinates.length - 1][1]);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = `hsla(${p.hue}, 100%, ${p.brightness}%, ${p.opacity})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    // Handling resizing
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.isOver = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isOver = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [currentScene]);

  return (
    <canvas
      ref={canvasRef}
      id="galaxy-canvas"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
