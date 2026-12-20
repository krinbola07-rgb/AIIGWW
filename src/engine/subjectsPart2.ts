import type { DrawContext } from './subjectsPart1';
import type { SubjectId } from './types';

function strokeIfSketchOrMinimal(ctx: CanvasRenderingContext2D, dc: DrawContext, width = 3) {
  if (dc.style === 'minimal' || dc.style === 'sketch') {
    ctx.strokeStyle = dc.style === 'sketch' ? '#1e293b' : '#0f172a';
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

function gradFill(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, dc: DrawContext) {
  if (dc.style === 'minimal') return dc.palette.base;
  if (dc.style === 'sketch') return '#f8fafc';
  const g = ctx.createRadialGradient(x - r * 0.28, y - r * 0.28, r * 0.08, x, y, r * 1.1);
  g.addColorStop(0, dc.palette.light);
  g.addColorStop(0.48, dc.palette.base);
  g.addColorStop(1, dc.palette.dark);
  return g;
}

export function drawSubjectPart2(subject: SubjectId, dc: DrawContext): boolean {
  const { ctx, size, palette, secondaryPalette, style, rng } = dc;
  const r = size * 0.42;

  switch (subject) {
    case 'cat': {
      // Body
      ctx.beginPath();
      ctx.ellipse(0, r * 0.45, r * 0.48, r * 0.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = gradFill(ctx, 0, r * 0.45, r * 0.5, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Tail
      ctx.beginPath();
      ctx.moveTo(r * 0.4, r * 0.68);
      ctx.bezierCurveTo(r * 0.9, r * 0.62, r * 0.92, r * 0.08, r * 0.64, r * 0.05);
      ctx.lineWidth = r * 0.14;
      ctx.lineCap = 'round';
      ctx.strokeStyle = style === 'sketch' ? '#334155' : palette.dark;
      ctx.stroke();

      // Ears
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * r * 0.12, -r * 0.45);
        ctx.lineTo(side * r * 0.46, -r * 0.85);
        ctx.lineTo(side * r * 0.44, -r * 0.24);
        ctx.closePath();
        ctx.fillStyle = gradFill(ctx, 0, -r * 0.5, r * 0.5, dc);
        ctx.fill();
        strokeIfSketchOrMinimal(ctx, dc);
      }

      // Head
      ctx.beginPath();
      ctx.arc(0, -r * 0.16, r * 0.46, 0, Math.PI * 2);
      ctx.fillStyle = gradFill(ctx, 0, -r * 0.16, r * 0.46, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Eyes
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(side * r * 0.17, -r * 0.2, r * 0.07, r * 0.09, 0, 0, Math.PI * 2);
        ctx.fillStyle = style === 'sketch' ? '#0f172a' : '#FEF08A';
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(side * r * 0.17, -r * 0.2, r * 0.03, r * 0.06, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
      }
      // Nose & whiskers
      ctx.beginPath();
      ctx.moveTo(-r * 0.05, -r * 0.06);
      ctx.lineTo(r * 0.05, -r * 0.06);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fillStyle = '#FB7185';
      ctx.fill();
      return true;
    }

    case 'dog': {
      // Floppy ears
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(side * r * 0.48, -r * 0.08, r * 0.18, r * 0.4, side * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = style === 'sketch' ? '#94a3b8' : palette.dark;
        ctx.fill();
        strokeIfSketchOrMinimal(ctx, dc);
      }
      // Body
      ctx.beginPath();
      ctx.ellipse(0, r * 0.5, r * 0.46, r * 0.44, 0, 0, Math.PI * 2);
      ctx.fillStyle = gradFill(ctx, 0, r * 0.5, r * 0.46, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Head
      ctx.beginPath();
      ctx.arc(0, -r * 0.15, r * 0.46, 0, Math.PI * 2);
      ctx.fillStyle = gradFill(ctx, 0, -r * 0.15, r * 0.46, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Snout
      ctx.beginPath();
      ctx.ellipse(0, r * 0.02, r * 0.24, r * 0.18, 0, 0, Math.PI * 2);
      ctx.fillStyle = style === 'sketch' ? '#f8fafc' : palette.light;
      ctx.fill();

      // Eyes + Nose
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(side * r * 0.18, -r * 0.24, r * 0.06, 0, Math.PI * 2);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
      }
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.02, r * 0.09, r * 0.06, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      return true;
    }

    case 'fish': {
      // Tail fin
      ctx.beginPath();
      ctx.moveTo(-r * 0.52, 0);
      ctx.lineTo(-r * 0.96, -r * 0.42);
      ctx.lineTo(-r * 0.85, 0);
      ctx.lineTo(-r * 0.96, r * 0.42);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#cbd5e1' : palette.dark;
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Body
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.68, r * 0.44, 0, 0, Math.PI * 2);
      ctx.fillStyle = gradFill(ctx, 0, 0, r * 0.68, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Eye
      ctx.beginPath();
      ctx.arc(r * 0.36, -r * 0.08, r * 0.09, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(r * 0.38, -r * 0.08, r * 0.05, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      return true;
    }

    case 'bird': {
      // Wing
      ctx.beginPath();
      ctx.ellipse(-r * 0.1, -r * 0.1, r * 0.48, r * 0.25, -0.45, 0, Math.PI * 2);
      ctx.fillStyle = style === 'sketch' ? '#cbd5e1' : palette.dark;
      ctx.fill();

      // Body
      ctx.beginPath();
      ctx.ellipse(0, r * 0.15, r * 0.52, r * 0.38, -0.15, 0, Math.PI * 2);
      ctx.fillStyle = gradFill(ctx, 0, r * 0.15, r * 0.52, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Head
      ctx.beginPath();
      ctx.arc(r * 0.38, -r * 0.22, r * 0.26, 0, Math.PI * 2);
      ctx.fillStyle = gradFill(ctx, r * 0.38, -r * 0.22, r * 0.26, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Beak
      ctx.beginPath();
      ctx.moveTo(r * 0.62, -r * 0.25);
      ctx.lineTo(r * 0.9, -r * 0.15);
      ctx.lineTo(r * 0.6, -r * 0.08);
      ctx.closePath();
      ctx.fillStyle = '#F59E0B';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(r * 0.46, -r * 0.26, r * 0.05, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      return true;
    }

    case 'butterfly': {
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(side * r * 0.44, -r * 0.25, r * 0.44, r * 0.34, side * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = gradFill(ctx, side * r * 0.44, -r * 0.25, r * 0.44, dc);
        ctx.fill();
        strokeIfSketchOrMinimal(ctx, dc);

        ctx.beginPath();
        ctx.ellipse(side * r * 0.34, r * 0.28, r * 0.32, r * 0.26, -side * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = style === 'sketch' ? '#e2e8f0' : palette.light;
        ctx.fill();
        strokeIfSketchOrMinimal(ctx, dc);
      }
      // Body
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.09, r * 0.48, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#1E293B';
      ctx.fill();
      return true;
    }

    case 'rocket': {
      // Exhaust flame
      ctx.beginPath();
      ctx.moveTo(-r * 0.2, r * 0.48);
      ctx.lineTo(0, r * 1.02);
      ctx.lineTo(r * 0.2, r * 0.48);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#94a3b8' : '#F97316';
      ctx.fill();

      // Side fins
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * r * 0.28, r * 0.15);
        ctx.lineTo(side * r * 0.62, r * 0.62);
        ctx.lineTo(side * r * 0.25, r * 0.5);
        ctx.closePath();
        ctx.fillStyle = gradFill(ctx, 0, 0, r, dc);
        ctx.fill();
        strokeIfSketchOrMinimal(ctx, dc);
      }

      // Fuselage
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.94);
      ctx.bezierCurveTo(r * 0.42, -r * 0.45, r * 0.36, r * 0.25, r * 0.24, r * 0.52);
      ctx.lineTo(-r * 0.24, r * 0.52);
      ctx.bezierCurveTo(-r * 0.36, r * 0.25, -r * 0.42, -r * 0.45, 0, -r * 0.94);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#f8fafc' : '#F1F5F9';
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Nose cone
      ctx.save();
      ctx.clip();
      ctx.fillStyle = gradFill(ctx, 0, -r * 0.6, r * 0.4, dc);
      ctx.fillRect(-r, -r, r * 2, r * 0.5);
      ctx.restore();

      // Porthole window
      ctx.beginPath();
      ctx.arc(0, -r * 0.12, r * 0.17, 0, Math.PI * 2);
      ctx.fillStyle = style === 'sketch' ? '#cbd5e1' : '#38BDF8';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#334155';
      ctx.stroke();
      return true;
    }

    case 'planet': {
      // Back ring half
      ctx.save();
      ctx.rotate(-0.28);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.15, r * 0.28, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = style === 'sketch' ? '#475569' : secondaryPalette.light;
      ctx.lineWidth = r * 0.12;
      ctx.stroke();
      ctx.restore();

      // Planet sphere
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.64, 0, Math.PI * 2);
      ctx.fillStyle = gradFill(ctx, 0, 0, r * 0.64, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Front ring half
      ctx.save();
      ctx.rotate(-0.28);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.15, r * 0.28, 0, 0, Math.PI);
      ctx.strokeStyle = style === 'sketch' ? '#334155' : secondaryPalette.base;
      ctx.lineWidth = r * 0.12;
      ctx.stroke();
      ctx.restore();
      return true;
    }

    case 'car': {
      // Body
      ctx.beginPath();
      ctx.moveTo(-r * 0.88, r * 0.35);
      ctx.lineTo(-r * 0.82, -r * 0.05);
      ctx.lineTo(-r * 0.45, -r * 0.08);
      ctx.lineTo(-r * 0.2, -r * 0.45);
      ctx.lineTo(r * 0.35, -r * 0.45);
      ctx.lineTo(r * 0.65, -r * 0.05);
      ctx.lineTo(r * 0.92, r * 0.06);
      ctx.lineTo(r * 0.9, r * 0.35);
      ctx.closePath();
      ctx.fillStyle = gradFill(ctx, 0, 0, r * 0.9, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Windows
      ctx.beginPath();
      ctx.moveTo(-r * 0.36, -r * 0.08);
      ctx.lineTo(-r * 0.16, -r * 0.36);
      ctx.lineTo(r * 0.3, -r * 0.36);
      ctx.lineTo(r * 0.52, -r * 0.08);
      ctx.closePath();
      ctx.fillStyle = style === 'sketch' ? '#cbd5e1' : '#BAE6FD';
      ctx.fill();

      // Wheels
      for (const wx of [-r * 0.52, r * 0.52]) {
        ctx.beginPath();
        ctx.arc(wx, r * 0.36, r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = '#0F172A';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(wx, r * 0.36, r * 0.1, 0, Math.PI * 2);
        ctx.fillStyle = '#CBD5E1';
        ctx.fill();
      }
      return true;
    }

    case 'robot': {
      // Antenna
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.68);
      ctx.lineTo(0, -r * 0.92);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -r * 0.95, r * 0.08, 0, Math.PI * 2);
      ctx.fillStyle = '#EF4444';
      ctx.fill();

      // Head
      ctx.beginPath();
      ctx.roundRect(-r * 0.45, -r * 0.68, r * 0.9, r * 0.64, 18);
      ctx.fillStyle = gradFill(ctx, 0, -r * 0.36, r * 0.5, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Visor & eyes
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.roundRect(-r * 0.34, -r * 0.5, r * 0.68, r * 0.24, 10);
      ctx.fill();
      ctx.fillStyle = '#38BDF8';
      for (const ex of [-r * 0.16, r * 0.16]) {
        ctx.beginPath();
        ctx.arc(ex, -r * 0.38, r * 0.07, 0, Math.PI * 2);
        ctx.fill();
      }

      // Torso
      ctx.beginPath();
      ctx.roundRect(-r * 0.52, 0, r * 1.04, r * 0.78, 18);
      ctx.fillStyle = gradFill(ctx, 0, r * 0.35, r * 0.6, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);
      return true;
    }

    case 'castle': {
      ctx.fillStyle = style === 'sketch' ? '#f8fafc' : '#CBD5E1';
      ctx.fillRect(-r * 0.56, -r * 0.1, r * 1.12, r * 0.95);
      strokeIfSketchOrMinimal(ctx, dc);

      // Side towers
      for (const tx of [-r * 0.72, r * 0.42]) {
        ctx.fillStyle = style === 'sketch' ? '#e2e8f0' : '#94A3B8';
        ctx.fillRect(tx, -r * 0.35, r * 0.3, r * 1.2);
        ctx.beginPath();
        ctx.moveTo(tx - r * 0.04, -r * 0.35);
        ctx.lineTo(tx + r * 0.15, -r * 0.85);
        ctx.lineTo(tx + r * 0.34, -r * 0.35);
        ctx.closePath();
        ctx.fillStyle = gradFill(ctx, tx + r * 0.15, -r * 0.6, r * 0.35, dc);
        ctx.fill();
        strokeIfSketchOrMinimal(ctx, dc);
      }

      // Center gate
      ctx.beginPath();
      ctx.roundRect(-r * 0.2, r * 0.3, r * 0.4, r * 0.55, [28, 28, 0, 0]);
      ctx.fillStyle = '#78350F';
      ctx.fill();
      return true;
    }

    case 'heart': {
      ctx.beginPath();
      ctx.moveTo(0, r * 0.84);
      ctx.bezierCurveTo(-r * 0.95, r * 0.25, -r * 1.05, -r * 0.55, -r * 0.45, -r * 0.72);
      ctx.bezierCurveTo(-r * 0.15, -r * 0.8, 0, -r * 0.46, 0, -r * 0.35);
      ctx.bezierCurveTo(0, -r * 0.46, r * 0.15, -r * 0.8, r * 0.45, -r * 0.72);
      ctx.bezierCurveTo(r * 1.05, -r * 0.55, r * 0.95, r * 0.25, 0, r * 0.84);
      ctx.closePath();
      ctx.fillStyle = gradFill(ctx, 0, 0, r * 0.9, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);
      return true;
    }

    case 'star': {
      ctx.beginPath();
      const spikes = 5;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? r * 0.88 : r * 0.38;
        const ang = (i * Math.PI) / spikes - Math.PI / 2;
        const x = Math.cos(ang) * rad;
        const y = Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = gradFill(ctx, 0, 0, r * 0.88, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);
      return true;
    }

    case 'diamond': {
      ctx.beginPath();
      ctx.moveTo(-r * 0.56, -r * 0.42);
      ctx.lineTo(r * 0.56, -r * 0.42);
      ctx.lineTo(r * 0.86, -r * 0.05);
      ctx.lineTo(0, r * 0.86);
      ctx.lineTo(-r * 0.86, -r * 0.05);
      ctx.closePath();
      ctx.fillStyle = gradFill(ctx, 0, 0, r * 0.86, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-r * 0.86, -r * 0.05);
      ctx.lineTo(r * 0.86, -r * 0.05);
      ctx.moveTo(-r * 0.35, -r * 0.05);
      ctx.lineTo(0, r * 0.86);
      ctx.lineTo(r * 0.35, -r * 0.05);
      ctx.stroke();
      return true;
    }

    case 'crown': {
      ctx.beginPath();
      ctx.moveTo(-r * 0.78, r * 0.48);
      ctx.lineTo(-r * 0.86, -r * 0.42);
      ctx.lineTo(-r * 0.35, r * 0.02);
      ctx.lineTo(0, -r * 0.62);
      ctx.lineTo(r * 0.35, r * 0.02);
      ctx.lineTo(r * 0.86, -r * 0.42);
      ctx.lineTo(r * 0.78, r * 0.48);
      ctx.closePath();
      ctx.fillStyle = gradFill(ctx, 0, 0, r * 0.85, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      for (const [gx, gy] of [
        [-r * 0.42, r * 0.25],
        [0, r * 0.2],
        [r * 0.42, r * 0.25],
      ]) {
        ctx.beginPath();
        ctx.arc(gx, gy, r * 0.08, 0, Math.PI * 2);
        ctx.fillStyle = '#EF4444';
        ctx.fill();
      }
      return true;
    }

    case 'sword': {
      ctx.save();
      ctx.rotate(0.7);
      // Blade
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.96);
      ctx.lineTo(r * 0.14, -r * 0.68);
      ctx.lineTo(r * 0.14, r * 0.42);
      ctx.lineTo(-r * 0.14, r * 0.42);
      ctx.lineTo(-r * 0.14, -r * 0.68);
      ctx.closePath();
      ctx.fillStyle = gradFill(ctx, 0, -r * 0.2, r * 0.8, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Guard
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.roundRect(-r * 0.4, r * 0.38, r * 0.8, r * 0.14, 6);
      ctx.fill();
      // Grip
      ctx.fillStyle = '#78350F';
      ctx.fillRect(-r * 0.08, r * 0.52, r * 0.16, r * 0.35);
      ctx.restore();
      return true;
    }

    case 'book': {
      // Cover
      ctx.fillStyle = gradFill(ctx, 0, 0, r * 0.9, dc);
      ctx.beginPath();
      ctx.roundRect(-r * 0.84, -r * 0.52, r * 1.68, r * 1.06, 10);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);

      // Left & right pages
      ctx.fillStyle = '#FFFBEB';
      ctx.fillRect(-r * 0.74, -r * 0.44, r * 0.7, r * 0.88);
      ctx.fillRect(r * 0.04, -r * 0.44, r * 0.7, r * 0.88);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-r * 0.62, i * r * 0.1);
        ctx.lineTo(-r * 0.16, i * r * 0.1);
        ctx.moveTo(r * 0.16, i * r * 0.1);
        ctx.lineTo(r * 0.62, i * r * 0.1);
        ctx.stroke();
      }
      return true;
    }

    case 'guitar': {
      ctx.save();
      ctx.rotate(0.42);
      // Neck
      ctx.fillStyle = '#78350F';
      ctx.fillRect(-r * 0.08, -r * 0.96, r * 0.16, r * 0.9);
      // Lower & upper bout
      ctx.beginPath();
      ctx.arc(0, r * 0.42, r * 0.48, 0, Math.PI * 2);
      ctx.arc(0, -r * 0.02, r * 0.34, 0, Math.PI * 2);
      ctx.fillStyle = gradFill(ctx, 0, r * 0.25, r * 0.6, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);
      // Soundhole
      ctx.beginPath();
      ctx.arc(0, r * 0.12, r * 0.16, 0, Math.PI * 2);
      ctx.fillStyle = '#1E293B';
      ctx.fill();
      ctx.restore();
      return true;
    }

    case 'moon': {
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.74, 0, Math.PI * 2);
      ctx.fillStyle = gradFill(ctx, 0, 0, r * 0.74, dc);
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc);
      // Craters
      ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
      for (const [cx, cy, cr] of [
        [-r * 0.24, -r * 0.2, r * 0.14],
        [r * 0.25, r * 0.18, r * 0.18],
        [-r * 0.12, r * 0.36, r * 0.09],
      ]) {
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.fill();
      }
      return true;
    }

    case 'eye': {
      ctx.beginPath();
      ctx.moveTo(-r * 0.92, 0);
      ctx.quadraticCurveTo(0, -r * 0.68, r * 0.92, 0);
      ctx.quadraticCurveTo(0, r * 0.68, -r * 0.92, 0);
      ctx.closePath();
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      strokeIfSketchOrMinimal(ctx, dc, 4);

      ctx.beginPath();
      ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
      ctx.fillStyle = gradFill(ctx, 0, 0, r * 0.38, dc);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2);
      ctx.fillStyle = '#0F172A';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(-r * 0.1, -r * 0.1, r * 0.07, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      return true;
    }

    case 'abstract':
    default: {
      // Rich procedural organic + geometric composition seeded deterministically
      const rings = 5;
      for (let i = 0; i < rings; i++) {
        const radius = r * (0.92 - i * 0.16);
        const cx = (rng() - 0.5) * r * 0.25;
        const cy = (rng() - 0.5) * r * 0.25;
        ctx.beginPath();
        const sides = i % 2 === 0 ? 64 : 5 + Math.floor(rng() * 4);
        for (let s = 0; s < sides; s++) {
          const ang = (s / sides) * Math.PI * 2;
          const wobble = sides > 12 ? 1 + 0.12 * Math.sin(ang * (3 + i) + rng() * 2) : 1;
          const px = cx + Math.cos(ang) * radius * wobble;
          const py = cy + Math.sin(ang) * radius * wobble;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = i % 2 === 0 ? gradFill(ctx, cx, cy, radius, dc) : secondaryPalette.light;
        ctx.globalAlpha = style === 'minimal' ? 0.9 : 0.72;
        ctx.fill();
        ctx.globalAlpha = 1;
        strokeIfSketchOrMinimal(ctx, dc, 2);
      }
      return true;
    }
  }
}
