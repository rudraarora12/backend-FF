import { useEffect, useRef } from 'react';

const fullTurn = Math.PI * 2;

function makeLoop(steps, pointAt) {
  return Array.from({ length: steps }, (_, index) => pointAt(index / steps * fullTurn));
}

const strands = Array.from({ length: 13 }, (_, index) => {
  const phase = index / 13 * fullTurn;
  return makeLoop(180, angle => {
    const radius = 1.34 + 0.48 * Math.cos(3 * angle) + 0.19 * Math.cos(phase);
    return [
      radius * Math.cos(2 * angle),
      radius * Math.sin(2 * angle),
      0.57 * Math.sin(3 * angle) + 0.19 * Math.sin(phase),
    ];
  });
});

const orbit = makeLoop(100, angle => [2.26 * Math.cos(angle), 2.26 * Math.sin(angle), 0]);
const orbitNodes = [0, 27, 66];

export default function OrbitScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let frameId = 0;
    let visible = false;
    let time = 0;
    let previousFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let tiltX = 0;
    let tiltY = 0;

    function draw() {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);

      const size = Math.min(width, height) * 0.195;
      const spin = time * 0.33;
      const pitch = 0.55 + Math.sin(time * 0.41) * 0.18 + tiltY;
      const yaw = -0.49 + spin + tiltX;
      const cosPitch = Math.cos(pitch);
      const sinPitch = Math.sin(pitch);
      const cosYaw = Math.cos(yaw);
      const sinYaw = Math.sin(yaw);

      function project([x, y, z]) {
        const horizontal = x * cosYaw + z * sinYaw;
        const depth = z * cosYaw - x * sinYaw;
        const vertical = y * cosPitch - depth * sinPitch;
        const scale = 5.8 / (5.8 - (y * sinPitch + depth * cosPitch));
        return [width / 2 + horizontal * scale * size, height / 2 + vertical * scale * size];
      }

      function trace(points, color, lineWidth) {
        context.beginPath();
        points.forEach(([x, y], index) => {
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        });
        context.closePath();
        context.strokeStyle = color;
        context.lineWidth = lineWidth;
        context.stroke();
      }

      const orbitPoints = orbit.map(([x, y]) => project([x, y * 0.48, y * 0.88]));
      trace(orbitPoints, 'rgb(187 167 255 / 55%)', 1);
      strands.forEach((strand, index) => {
        const color = index % 4 === 0 ? 'rgb(133 236 244 / 85%)' : 'rgb(103 233 203 / 35%)';
        trace(strand.map(project), color, 1);
      });

      orbitNodes.forEach((offset, index) => {
        const position = offset + time * 11;
        const step = Math.floor(position);
        const fraction = position - step;
        const [fromX, fromY] = orbitPoints[step % orbitPoints.length];
        const [toX, toY] = orbitPoints[(step + 1) % orbitPoints.length];
        const x = fromX + (toX - fromX) * fraction;
        const y = fromY + (toY - fromY) * fraction;
        context.beginPath();
        context.arc(x, y, index === 0 ? 4 : 2.5, 0, fullTurn);
        context.shadowColor = '#bba7ff';
        context.shadowBlur = 16;
        context.fillStyle = '#e7deff';
        context.fill();
      });
      context.shadowBlur = 0;
    }

    function animate(now) {
      const elapsed = previousFrame ? Math.min((now - previousFrame) / 1000, 0.05) : 0;
      previousFrame = now;
      time += elapsed;
      const ease = 1 - Math.exp(-elapsed * 6);
      tiltX += (pointerX - tiltX) * ease;
      tiltY += (pointerY - tiltY) * ease;
      draw();
      frameId = window.requestAnimationFrame(animate);
    }

    function syncMotion() {
      window.cancelAnimationFrame(frameId);
      previousFrame = 0;
      if (visible && !document.hidden && !reducedMotion.matches) {
        frameId = window.requestAnimationFrame(animate);
      } else if (reducedMotion.matches) {
        tiltX = 0;
        tiltY = 0;
        draw();
      }
    }

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw();
    }

    function steer(event) {
      const bounds = canvas.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.65;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.48;
    }

    function resetPointer() {
      pointerX = 0;
      pointerY = 0;
    }

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    });
    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    document.addEventListener('visibilitychange', syncMotion);
    reducedMotion.addEventListener('change', syncMotion);
    canvas.addEventListener('pointermove', steer);
    canvas.addEventListener('pointerleave', resetPointer);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncMotion);
      reducedMotion.removeEventListener('change', syncMotion);
      canvas.removeEventListener('pointermove', steer);
      canvas.removeEventListener('pointerleave', resetPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="prep-orbit" aria-hidden="true" />;
}
