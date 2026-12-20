import type { ColorPalette, RenderStyleId, SubjectId } from './types';

export interface DrawContext {
  ctx: CanvasRenderingContext2D;
  size: number;
  palette: ColorPalette;
  secondaryPalette: ColorPalette;
  style: RenderStyleId;
  rng: () => number;
  bright: boolean;
}

function applyOutlineIfNeeded(ctx: CanvasRenderingContext2D, style: RenderStyleId, width = 3) {
  if (style === 'minimal' || style === 'sketch') {
    ctx.strokeStyle = style === 'sketch' ? '#1e293b' : '#0f172a';
    ctx.lineWidth = style === 'sketch' ? width * 0.8 : width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

function makeVolumeGradient(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  palette: ColorPalette,
  style: RenderStyleId
): string | CanvasGradient {
  if (style === 'minimal') return palette.base;
  if (style === 'sketch') return '#f8fafc';
  const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.08, x, y, r * 1.15);
  grad.addColorStop(0, palette.light);
  grad.addColorStop(0.42, palette.base);
  grad.addColorStop(1, palette.dark);
  return grad;
}

export function drawSubjectPart1(subject: SubjectId, dc: DrawContext): boolean {
  const { ctx, size, palette, secondaryPalette, style, rng, bright } = dc;
  const r = size * 0.42;

  switch (subject) {
    case 'apple': {
      // Soft contact shadow
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
      ctx.beginPath();
      ctx.ellipse(0, r * 0.96, r * 0.72, r * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Main apple silhouette
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.62);
      ctx.bezierCurveTo(r * 0.48, -r * 0.98, r * 1.05, -r * 0.56, r * 0.92, r * 0.12);
      ctx.bezierCurveTo(r * 0.84, r * 0.65, r * 0.44, r * 0.96, r * 0.14, r * 0.88);
      ctx.bezierCurveTo(r * 0.05, r * 0.85, -r * 0.05, r * 0.85, -r * 0.14, r * 0.88);
      ctx.bezierCurveTo(-r * 0.44, r * 0.96, -r * 0.84, r * 0.65, -r * 0.92, r * 0.12);
      ctx.bezierCurveTo(-r * 1.05, -r * 0.56, -r * 0.48, -r * 0.98, 0, -r * 0.62);
      ctx.closePath();

      ctx.fillStyle = makeVolumeGradient(ctx, 0, 0, r, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3.5);

      if (style !== 'minimal' && style !== 'sketch') {
        // Subtle organic skin freckles
        ctx.save();
        ctx.clip();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        for (let i = 0; i < 18; i++) {
          const sx = (rng() - 0.5) * r * 1.4;
          const sy = (rng() - 0.5) * r * 1.4;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.5 + rng() * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        // Bottom rim reflection
        const rim = ctx.createLinearGradient(0, r * 0.3, 0, r * 0.95);
        rim.addColorStop(0, 'rgba(255,255,255,0)');
        rim.addColorStop(1, 'rgba(255,255,255,0.18)');
        ctx.fillStyle = rim;
        ctx.fillRect(-r, r * 0.3, r * 2, r * 0.7);
        ctx.restore();

        // Top stem cavity shadow
        const cavity = ctx.createRadialGradient(0, -r * 0.56, 2, 0, -r * 0.56, r * 0.32);
        cavity.addColorStop(0, 'rgba(15, 23, 42, 0.42)');
        cavity.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = cavity;
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.56, r * 0.32, r * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();

        // Glossy specular highlight
        ctx.save();
        ctx.translate(-r * 0.42, -r * 0.25);
        ctx.rotate(-0.45);
        const spec = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 0.36);
        spec.addColorStop(0, bright ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.72)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = spec;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.18, r * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Woody stem
      ctx.beginPath();
      ctx.moveTo(-r * 0.04, -r * 0.58);
      ctx.quadraticCurveTo(-r * 0.02, -r * 0.92, r * 0.14, -r * 1.04);
      ctx.lineTo(r * 0.22, -r * 0.98);
      ctx.quadraticCurveTo(r * 0.06, -r * 0.85, r * 0.05, -r * 0.58);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#334155' : '#78350F';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2);

      // Green leaf
      ctx.beginPath();
      ctx.moveTo(r * 0.06, -r * 0.78);
      ctx.bezierCurveTo(r * 0.32, -r * 1.15, r * 0.75, -r * 0.95, r * 0.78, -r * 0.62);
      ctx.bezierCurveTo(r * 0.52, -r * 0.54, r * 0.22, -r * 0.62, r * 0.06, -r * 0.78);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#e2e8f0' : '#22C55E';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2);

      // Leaf central vein
      ctx.beginPath();
      ctx.moveTo(r * 0.1, -r * 0.77);
      ctx.quadraticCurveTo(r * 0.42, -r * 0.82, r * 0.68, -r * 0.66);
      ctx.strokeStyle = style === 'sketch' ? '#1e293b' : '#15803D';
      ctx.lineWidth = 2;
      ctx.stroke();
      return true;
    }

    case 'banana': {
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
      ctx.beginPath();
      ctx.ellipse(0, r * 0.72, r * 0.85, r * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.beginPath();
      ctx.moveTo(-r * 0.88, -r * 0.38);
      ctx.bezierCurveTo(-r * 0.48, r * 0.65, r * 0.45, r * 0.78, r * 0.92, -r * 0.12);
      ctx.bezierCurveTo(r * 0.96, -r * 0.25, r * 0.86, -r * 0.34, r * 0.75, -r * 0.26);
      ctx.bezierCurveTo(r * 0.38, r * 0.35, -r * 0.32, r * 0.25, -r * 0.72, -r * 0.48);
      ctx.closePath();

      ctx.fillStyle = makeVolumeGradient(ctx, 0, r * 0.15, r, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Banana ridge highlight
      if (style !== 'minimal' && style !== 'sketch') {
        ctx.beginPath();
        ctx.moveTo(-r * 0.74, -r * 0.34);
        ctx.quadraticCurveTo(0, r * 0.56, r * 0.78, -r * 0.12);
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      // Stem tip
      ctx.fillStyle = style === 'sketch' ? '#334155' : '#78350F';
      ctx.beginPath();
      ctx.roundRect(-r * 0.92, -r * 0.55, r * 0.18, r * 0.18, 4);
      ctx.fill();
      return true;
    }

    case 'orange': {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.15)';
      ctx.beginPath();
      ctx.ellipse(0, r * 0.9, r * 0.68, r * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, r * 0.86, 0, Math.PI * 2);
      ctx.fillStyle = makeVolumeGradient(ctx, 0, 0, r * 0.9, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      if (style !== 'minimal' && style !== 'sketch') {
        // Citrus pores
        ctx.save();
        ctx.clip();
        ctx.fillStyle = 'rgba(124, 45, 18, 0.16)';
        for (let i = 0; i < 45; i++) {
          const ang = rng() * Math.PI * 2;
          const dist = Math.sqrt(rng()) * r * 0.8;
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * dist, Math.sin(ang) * dist, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Leaf
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.84);
      ctx.bezierCurveTo(r * 0.28, -r * 1.15, r * 0.68, -r * 0.95, r * 0.6, -r * 0.68);
      ctx.bezierCurveTo(r * 0.36, -r * 0.64, r * 0.15, -r * 0.72, 0, -r * 0.84);
      ctx.fillStyle = style === 'sketch' ? '#e2e8f0' : '#16A34A';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2);
      return true;
    }

    case 'strawberry': {
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.65);
      ctx.bezierCurveTo(r * 0.82, -r * 0.72, r * 0.92, 0, 0, r * 0.92);
      ctx.bezierCurveTo(-r * 0.92, 0, -r * 0.82, -r * 0.72, 0, -r * 0.65);
      ctx.closePath();
      ctx.fillStyle = makeVolumeGradient(ctx, 0, 0, r, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Seeds
      ctx.fillStyle = style === 'sketch' ? '#334155' : '#FEF08A';
      for (let row = -2; row <= 3; row++) {
        const y = row * r * 0.22;
        const maxW = Math.max(0.15, 0.58 - (row + 2) * 0.1) * r;
        for (let col = -2; col <= 2; col++) {
          const x = col * (maxW * 0.45) + (row % 2) * 6;
          if (Math.abs(x) < maxW) {
            ctx.beginPath();
            ctx.ellipse(x, y, 2.5, 4, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Calyx leaves
      ctx.fillStyle = style === 'sketch' ? '#cbd5e1' : '#16A34A';
      for (let i = -2; i <= 2; i++) {
        ctx.save();
        ctx.translate(0, -r * 0.66);
        ctx.rotate(i * 0.42);
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.12, r * 0.13, r * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();
        applyOutlineIfNeeded(ctx, style, 1.5);
        ctx.restore();
      }
      return true;
    }

    case 'pineapple': {
      // Crown leaves
      const crownColor = style === 'sketch' ? '#cbd5e1' : '#16A34A';
      for (let i = -3; i <= 3; i++) {
        ctx.save();
        ctx.translate(0, -r * 0.48);
        ctx.rotate(i * 0.22);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(r * 0.14, -r * 0.4, 0, -r * 0.65 + Math.abs(i) * 10);
        ctx.quadraticCurveTo(-r * 0.14, -r * 0.4, 0, 0);
        ctx.fillStyle = crownColor;
        ctx.fill();
        applyOutlineIfNeeded(ctx, style, 2);
        ctx.restore();
      }

      // Body
      ctx.beginPath();
      ctx.ellipse(0, r * 0.24, r * 0.56, r * 0.7, 0, 0, Math.PI * 2);
      ctx.fillStyle = makeVolumeGradient(ctx, 0, r * 0.24, r * 0.7, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Diamond crosshatch
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = style === 'sketch' ? '#334155' : 'rgba(120, 53, 15, 0.35)';
      ctx.lineWidth = 2.5;
      for (let i = -6; i <= 6; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 28 - r, -r * 0.5);
        ctx.lineTo(i * 28 + r, r);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(i * 28 + r, -r * 0.5);
        ctx.lineTo(i * 28 - r, r);
        ctx.stroke();
      }
      ctx.restore();
      return true;
    }

    case 'watermelon': {
      ctx.save();
      ctx.rotate(-0.15);
      // Outer green rind
      ctx.beginPath();
      ctx.arc(0, -r * 0.2, r * 0.92, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#cbd5e1' : '#15803D';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // White pith
      ctx.beginPath();
      ctx.arc(0, -r * 0.2, r * 0.82, 0.11 * Math.PI, 0.89 * Math.PI);
      ctx.closePath();
      ctx.fillStyle = '#ECFDF5';
      ctx.fill();

      // Red flesh
      ctx.beginPath();
      ctx.arc(0, -r * 0.2, r * 0.74, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.closePath();
      ctx.fillStyle = makeVolumeGradient(ctx, 0, r * 0.2, r * 0.75, palette, style);
      ctx.fill();

      // Seeds
      ctx.fillStyle = '#0f172a';
      for (let i = 0; i < 9; i++) {
        const ang = 0.22 * Math.PI + (i / 8) * 0.56 * Math.PI;
        const dist = r * (0.35 + (i % 2) * 0.18);
        ctx.beginPath();
        ctx.ellipse(Math.cos(ang) * dist, -r * 0.2 + Math.sin(ang) * dist, 3.5, 6, ang, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return true;
    }

    case 'cherry': {
      // Stems
      ctx.strokeStyle = style === 'sketch' ? '#1e293b' : '#15803D';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-r * 0.38, r * 0.28);
      ctx.quadraticCurveTo(-r * 0.15, -r * 0.45, r * 0.08, -r * 0.82);
      ctx.quadraticCurveTo(r * 0.22, -r * 0.38, r * 0.42, r * 0.24);
      ctx.stroke();

      // Leaf
      ctx.beginPath();
      ctx.ellipse(r * 0.28, -r * 0.72, r * 0.25, r * 0.12, -0.4, 0, Math.PI * 2);
      ctx.fillStyle = style === 'sketch' ? '#e2e8f0' : '#22C55E';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2);

      // Two cherries
      for (const [cx, cy] of [
        [-r * 0.4, r * 0.36],
        [r * 0.42, r * 0.32],
      ]) {
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = makeVolumeGradient(ctx, cx, cy, r * 0.42, palette, style);
        ctx.fill();
        applyOutlineIfNeeded(ctx, style, 3);
        if (style !== 'minimal' && style !== 'sketch') {
          ctx.fillStyle = 'rgba(255,255,255,0.65)';
          ctx.beginPath();
          ctx.ellipse(cx - r * 0.14, cy - r * 0.14, r * 0.1, r * 0.06, -0.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return true;
    }

    case 'grape': {
      // Stem & leaf
      ctx.strokeStyle = style === 'sketch' ? '#1e293b' : '#78350F';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.85);
      ctx.lineTo(0, -r * 0.45);
      ctx.stroke();

      const coords: Array<[number, number]> = [
        [-r * 0.32, -r * 0.35],
        [0, -r * 0.38],
        [r * 0.32, -r * 0.35],
        [-r * 0.45, -r * 0.06],
        [-r * 0.15, -r * 0.06],
        [r * 0.15, -r * 0.06],
        [r * 0.45, -r * 0.06],
        [-r * 0.28, r * 0.24],
        [0, r * 0.24],
        [r * 0.28, r * 0.24],
        [-r * 0.14, r * 0.52],
        [r * 0.14, r * 0.52],
        [0, r * 0.78],
      ];
      for (const [gx, gy] of coords) {
        ctx.beginPath();
        ctx.arc(gx, gy, r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = makeVolumeGradient(ctx, gx, gy, r * 0.22, palette, style);
        ctx.fill();
        applyOutlineIfNeeded(ctx, style, 2);
      }
      return true;
    }

    case 'lemon': {
      ctx.save();
      ctx.rotate(-0.2);
      ctx.beginPath();
      ctx.moveTo(-r * 0.92, 0);
      ctx.bezierCurveTo(-r * 0.72, -r * 0.65, r * 0.72, -r * 0.65, r * 0.92, 0);
      ctx.bezierCurveTo(r * 0.72, r * 0.65, -r * 0.72, r * 0.65, -r * 0.92, 0);
      ctx.closePath();
      ctx.fillStyle = makeVolumeGradient(ctx, 0, 0, r * 0.85, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);
      ctx.restore();
      return true;
    }

    case 'coffee': {
      // Saucer
      ctx.beginPath();
      ctx.ellipse(0, r * 0.68, r * 0.88, r * 0.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = style === 'sketch' ? '#f1f5f9' : '#E2E8F0';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2.5);

      // Handle
      ctx.beginPath();
      ctx.arc(r * 0.55, r * 0.05, r * 0.28, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.strokeStyle = style === 'sketch' ? '#1e293b' : '#FFFFFF';
      ctx.lineWidth = r * 0.14;
      ctx.stroke();

      // Cup body
      ctx.beginPath();
      ctx.moveTo(-r * 0.58, -r * 0.3);
      ctx.lineTo(r * 0.58, -r * 0.3);
      ctx.bezierCurveTo(r * 0.56, r * 0.55, r * 0.3, r * 0.68, 0, r * 0.68);
      ctx.bezierCurveTo(-r * 0.3, r * 0.68, -r * 0.56, r * 0.55, -r * 0.58, -r * 0.3);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#f8fafc' : '#FFFFFF';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Coffee rim & liquid
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.3, r * 0.58, r * 0.16, 0, 0, Math.PI * 2);
      ctx.fillStyle = style === 'sketch' ? '#cbd5e1' : palette.dark;
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2);

      // Steam wisps
      ctx.strokeStyle = style === 'sketch' ? '#475569' : 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      for (const sx of [-r * 0.22, 0, r * 0.22]) {
        ctx.beginPath();
        ctx.moveTo(sx, -r * 0.52);
        ctx.bezierCurveTo(sx - 16, -r * 0.72, sx + 16, -r * 0.88, sx, -r * 1.06);
        ctx.stroke();
      }
      return true;
    }

    case 'icecream': {
      // Cone
      ctx.beginPath();
      ctx.moveTo(-r * 0.48, -r * 0.05);
      ctx.lineTo(r * 0.48, -r * 0.05);
      ctx.lineTo(0, r * 0.96);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#e2e8f0' : '#D97706';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Scoops
      ctx.beginPath();
      ctx.arc(-r * 0.24, -r * 0.2, r * 0.36, 0, Math.PI * 2);
      ctx.arc(r * 0.24, -r * 0.2, r * 0.36, 0, Math.PI * 2);
      ctx.arc(0, -r * 0.48, r * 0.38, 0, Math.PI * 2);
      ctx.fillStyle = makeVolumeGradient(ctx, 0, -r * 0.35, r * 0.6, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2.5);

      // Cherry on top
      ctx.beginPath();
      ctx.arc(0, -r * 0.88, r * 0.12, 0, Math.PI * 2);
      ctx.fillStyle = style === 'sketch' ? '#334155' : '#DC2626';
      ctx.fill();
      return true;
    }

    case 'pizza': {
      ctx.save();
      ctx.rotate(-0.15);
      // Slice triangle
      ctx.beginPath();
      ctx.moveTo(0, r * 0.88);
      ctx.lineTo(-r * 0.72, -r * 0.56);
      ctx.quadraticCurveTo(0, -r * 0.76, r * 0.72, -r * 0.56);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#f8fafc' : '#FACC15';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Crust
      ctx.beginPath();
      ctx.moveTo(-r * 0.76, -r * 0.54);
      ctx.quadraticCurveTo(0, -r * 0.8, r * 0.76, -r * 0.54);
      ctx.lineWidth = r * 0.22;
      ctx.lineCap = 'round';
      ctx.strokeStyle = style === 'sketch' ? '#94a3b8' : '#D97706';
      ctx.stroke();

      // Pepperoni
      for (const [px, py] of [
        [-r * 0.22, -r * 0.22],
        [r * 0.2, -r * 0.18],
        [-r * 0.04, r * 0.18],
        [r * 0.08, -r * 0.42],
      ]) {
        ctx.beginPath();
        ctx.arc(px, py, r * 0.13, 0, Math.PI * 2);
        ctx.fillStyle = style === 'sketch' ? '#475569' : '#DC2626';
        ctx.fill();
      }
      ctx.restore();
      return true;
    }

    case 'cake': {
      // Plate
      ctx.beginPath();
      ctx.ellipse(0, r * 0.76, r * 0.86, r * 0.16, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#E2E8F0';
      ctx.fill();

      // Cake base
      ctx.beginPath();
      ctx.roundRect(-r * 0.65, -r * 0.1, r * 1.3, r * 0.8, 12);
      ctx.fillStyle = makeVolumeGradient(ctx, 0, r * 0.3, r * 0.8, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Frosting drips
      ctx.beginPath();
      ctx.moveTo(-r * 0.66, -r * 0.12);
      ctx.lineTo(r * 0.66, -r * 0.12);
      ctx.lineTo(r * 0.66, r * 0.15);
      ctx.quadraticCurveTo(r * 0.4, r * 0.3, r * 0.2, r * 0.12);
      ctx.quadraticCurveTo(0, r * 0.35, -r * 0.2, r * 0.12);
      ctx.quadraticCurveTo(-r * 0.4, r * 0.32, -r * 0.66, r * 0.15);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#f8fafc' : '#FFF1F2';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2);

      // Candle
      ctx.fillStyle = style === 'sketch' ? '#475569' : secondaryPalette.base;
      ctx.fillRect(-r * 0.06, -r * 0.56, r * 0.12, r * 0.45);
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.72, r * 0.08, r * 0.15, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#F59E0B';
      ctx.fill();
      return true;
    }

    case 'tree': {
      // Trunk
      ctx.fillStyle = style === 'sketch' ? '#475569' : '#78350F';
      ctx.beginPath();
      ctx.moveTo(-r * 0.16, r * 0.92);
      ctx.lineTo(-r * 0.1, 0);
      ctx.lineTo(r * 0.1, 0);
      ctx.lineTo(r * 0.16, r * 0.92);
      ctx.closePath();
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2.5);

      // Foliage clusters
      const puffs: Array<[number, number, number]> = [
        [-r * 0.38, -r * 0.08, r * 0.42],
        [r * 0.38, -r * 0.08, r * 0.42],
        [-r * 0.24, -r * 0.48, r * 0.44],
        [r * 0.24, -r * 0.48, r * 0.44],
        [0, -r * 0.68, r * 0.48],
        [0, -r * 0.22, r * 0.48],
      ];
      for (const [fx, fy, fr] of puffs) {
        ctx.beginPath();
        ctx.arc(fx, fy, fr, 0, Math.PI * 2);
        ctx.fillStyle = makeVolumeGradient(ctx, fx, fy, fr, palette, style);
        ctx.fill();
        applyOutlineIfNeeded(ctx, style, 2);
      }
      return true;
    }

    case 'house': {
      // Main wall
      ctx.fillStyle = style === 'sketch' ? '#f8fafc' : '#F8FAFC';
      ctx.beginPath();
      ctx.rect(-r * 0.68, -r * 0.08, r * 1.36, r * 0.96);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Chimney
      ctx.fillStyle = style === 'sketch' ? '#94a3b8' : '#64748B';
      ctx.fillRect(r * 0.32, -r * 0.78, r * 0.2, r * 0.45);
      applyOutlineIfNeeded(ctx, style, 2);

      // Roof
      ctx.beginPath();
      ctx.moveTo(-r * 0.86, -r * 0.04);
      ctx.lineTo(0, -r * 0.84);
      ctx.lineTo(r * 0.86, -r * 0.04);
      ctx.closePath();
      ctx.fillStyle = makeVolumeGradient(ctx, 0, -r * 0.4, r * 0.85, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Door
      ctx.fillStyle = style === 'sketch' ? '#475569' : '#78350F';
      ctx.beginPath();
      ctx.roundRect(-r * 0.16, r * 0.3, r * 0.32, r * 0.58, [16, 16, 0, 0]);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2);

      // Windows
      ctx.fillStyle = style === 'sketch' ? '#e2e8f0' : '#FDE047';
      for (const wx of [-r * 0.48, r * 0.26]) {
        ctx.fillRect(wx, r * 0.16, r * 0.22, r * 0.24);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.strokeRect(wx, r * 0.16, r * 0.22, r * 0.24);
      }
      return true;
    }

    case 'mountain': {
      // Back mountain
      ctx.beginPath();
      ctx.moveTo(-r * 1.1, r * 0.88);
      ctx.lineTo(-r * 0.28, -r * 0.52);
      ctx.lineTo(r * 0.45, r * 0.88);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#cbd5e1' : palette.dark;
      ctx.fill();

      // Main peak
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, r * 0.88);
      ctx.lineTo(r * 0.15, -r * 0.82);
      ctx.lineTo(r * 1.1, r * 0.88);
      ctx.closePath();
      ctx.fillStyle = makeVolumeGradient(ctx, r * 0.15, 0, r * 0.9, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Snow cap
      ctx.beginPath();
      ctx.moveTo(r * 0.15, -r * 0.82);
      ctx.lineTo(-r * 0.14, -r * 0.25);
      ctx.lineTo(0, -r * 0.18);
      ctx.lineTo(r * 0.16, -r * 0.28);
      ctx.lineTo(r * 0.3, -r * 0.18);
      ctx.lineTo(r * 0.46, -r * 0.26);
      ctx.closePath();
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      return true;
    }

    case 'flower': {
      // Stem
      ctx.strokeStyle = style === 'sketch' ? '#334155' : '#16A34A';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.15);
      ctx.quadraticCurveTo(r * 0.08, r * 0.4, 0, r * 0.95);
      ctx.stroke();

      // Petals
      const petalCount = 8;
      for (let i = 0; i < petalCount; i++) {
        ctx.save();
        ctx.translate(0, -r * 0.25);
        ctx.rotate((i / petalCount) * Math.PI * 2);
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.38, r * 0.19, r * 0.34, 0, 0, Math.PI * 2);
        ctx.fillStyle = makeVolumeGradient(ctx, 0, -r * 0.38, r * 0.36, palette, style);
        ctx.fill();
        applyOutlineIfNeeded(ctx, style, 2);
        ctx.restore();
      }

      // Center
      ctx.beginPath();
      ctx.arc(0, -r * 0.25, r * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = style === 'sketch' ? '#cbd5e1' : '#FACC15';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2);
      return true;
    }

    case 'sunflower': {
      ctx.strokeStyle = style === 'sketch' ? '#334155' : '#15803D';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.2);
      ctx.lineTo(0, r * 0.95);
      ctx.stroke();

      const petals = 16;
      for (let i = 0; i < petals; i++) {
        ctx.save();
        ctx.translate(0, -r * 0.25);
        ctx.rotate((i / petals) * Math.PI * 2);
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.44, r * 0.11, r * 0.3, 0, 0, Math.PI * 2);
        ctx.fillStyle = makeVolumeGradient(ctx, 0, -r * 0.44, r * 0.3, palette, style);
        ctx.fill();
        applyOutlineIfNeeded(ctx, style, 1.5);
        ctx.restore();
      }

      ctx.beginPath();
      ctx.arc(0, -r * 0.25, r * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = style === 'sketch' ? '#334155' : '#78350F';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 2);
      return true;
    }

    case 'mushroom': {
      // Stem
      ctx.beginPath();
      ctx.roundRect(-r * 0.22, r * 0.05, r * 0.44, r * 0.84, 16);
      ctx.fillStyle = style === 'sketch' ? '#f8fafc' : '#FEF3C7';
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Cap
      ctx.beginPath();
      ctx.arc(0, r * 0.1, r * 0.78, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = makeVolumeGradient(ctx, 0, -r * 0.2, r * 0.78, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // White spots
      ctx.fillStyle = '#FFFFFF';
      for (const [sx, sy, sr] of [
        [-r * 0.36, -r * 0.16, r * 0.12],
        [r * 0.04, -r * 0.38, r * 0.14],
        [r * 0.38, -r * 0.14, r * 0.1],
      ]) {
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      return true;
    }

    case 'sun': {
      const rays = 12;
      ctx.strokeStyle = style === 'sketch' ? '#334155' : palette.light;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      for (let i = 0; i < rays; i++) {
        const ang = (i / rays) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * r * 0.68, Math.sin(ang) * r * 0.68);
        ctx.lineTo(Math.cos(ang) * r * 0.96, Math.sin(ang) * r * 0.96);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2);
      ctx.fillStyle = makeVolumeGradient(ctx, 0, 0, r * 0.56, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);
      return true;
    }

    case 'cloud': {
      const circles: Array<[number, number, number]> = [
        [-r * 0.45, r * 0.15, r * 0.34],
        [r * 0.45, r * 0.15, r * 0.34],
        [-r * 0.18, -r * 0.18, r * 0.42],
        [r * 0.22, -r * 0.1, r * 0.36],
        [0, r * 0.18, r * 0.36],
      ];
      ctx.fillStyle = makeVolumeGradient(ctx, 0, -r * 0.1, r * 0.8, palette, style);
      for (const [cx, cy, cr] of circles) {
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.fill();
      }
      if (style === 'minimal' || style === 'sketch') {
        ctx.beginPath();
        ctx.roundRect(-r * 0.78, -r * 0.2, r * 1.56, r * 0.7, 40);
        applyOutlineIfNeeded(ctx, style, 2);
      }
      return true;
    }

    case 'flame': {
      ctx.beginPath();
      ctx.moveTo(0, r * 0.92);
      ctx.bezierCurveTo(-r * 0.78, r * 0.72, -r * 0.65, -r * 0.15, 0, -r * 0.94);
      ctx.bezierCurveTo(r * 0.65, -r * 0.15, r * 0.78, r * 0.72, 0, r * 0.92);
      ctx.closePath();
      ctx.fillStyle = makeVolumeGradient(ctx, 0, 0, r, palette, style);
      ctx.fill();
      applyOutlineIfNeeded(ctx, style, 3);

      // Inner core
      ctx.beginPath();
      ctx.moveTo(0, r * 0.82);
      ctx.bezierCurveTo(-r * 0.38, r * 0.68, -r * 0.32, r * 0.08, 0, -r * 0.42);
      ctx.bezierCurveTo(r * 0.32, r * 0.08, r * 0.38, r * 0.68, 0, r * 0.82);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#f8fafc' : '#FEF08A';
      ctx.fill();
      return true;
    }

    default:
      return false;
  }
}
