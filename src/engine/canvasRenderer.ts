import {
  ASPECT_RATIOS,
  createRng,
  getColorPalette,
  getSubjectDefinition,
  hashPrompt,
  parsePrompt,
} from './promptParser';
import { drawSubjectPart1 } from './subjectsPart1';
import { drawSubjectPart2 } from './subjectsPart2';
import type {
  ColorPalette,
  EnvironmentId,
  GenerationParams,
  ParsedPrompt,
  RenderStyleId,
  SubjectId,
} from './types';

function drawBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  env: EnvironmentId,
  style: RenderStyleId,
  rng: () => number
) {
  if (style === 'sketch') {
    ctx.fillStyle = '#F8F5EE';
    ctx.fillRect(0, 0, width, height);
    // Subtle paper grain lines
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 60; i++) {
      const y = rng() * height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y + (rng() - 0.5) * 6);
      ctx.stroke();
    }
    return;
  }

  switch (env) {
    case 'table': {
      const wall = ctx.createLinearGradient(0, 0, 0, height * 0.68);
      wall.addColorStop(0, '#F1F5F9');
      wall.addColorStop(1, '#E2E8F0');
      ctx.fillStyle = wall;
      ctx.fillRect(0, 0, width, height);

      const wood = ctx.createLinearGradient(0, height * 0.66, 0, height);
      wood.addColorStop(0, '#D97706');
      wood.addColorStop(0.15, '#B45309');
      wood.addColorStop(1, '#78350F');
      ctx.fillStyle = wood;
      ctx.fillRect(0, height * 0.66, width, height * 0.34);

      // Table edge highlight
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(0, height * 0.66, width, 3);
      break;
    }

    case 'day': {
      const sky = ctx.createLinearGradient(0, 0, 0, height * 0.72);
      sky.addColorStop(0, '#38BDF8');
      sky.addColorStop(1, '#BAE6FD');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Soft clouds
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      for (let i = 0; i < 3; i++) {
        const cx = width * (0.2 + i * 0.3 + (rng() - 0.5) * 0.08);
        const cy = height * (0.16 + (i % 2) * 0.08);
        ctx.beginPath();
        ctx.arc(cx, cy, width * 0.06, 0, Math.PI * 2);
        ctx.arc(cx + width * 0.05, cy - 8, width * 0.05, 0, Math.PI * 2);
        ctx.arc(cx - width * 0.05, cy + 4, width * 0.045, 0, Math.PI * 2);
        ctx.fill();
      }

      const grass = ctx.createLinearGradient(0, height * 0.68, 0, height);
      grass.addColorStop(0, '#4ADE80');
      grass.addColorStop(1, '#15803D');
      ctx.fillStyle = grass;
      ctx.fillRect(0, height * 0.68, width, height * 0.32);
      break;
    }

    case 'sunset': {
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, '#4C1D95');
      sky.addColorStop(0.45, '#DB2777');
      sky.addColorStop(0.72, '#F97316');
      sky.addColorStop(1, '#1E1B4B');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Setting sun glow
      const sunGlow = ctx.createRadialGradient(width * 0.5, height * 0.66, 10, width * 0.5, height * 0.66, width * 0.32);
      sunGlow.addColorStop(0, '#FEF08A');
      sunGlow.addColorStop(0.4, 'rgba(251, 146, 60, 0.55)');
      sunGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, height * 0.72, width, height * 0.28);
      break;
    }

    case 'night': {
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, '#020617');
      sky.addColorStop(0.7, '#0F172A');
      sky.addColorStop(1, '#1E293B');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#F8FAFC';
      for (let i = 0; i < 65; i++) {
        ctx.globalAlpha = 0.25 + rng() * 0.75;
        ctx.beginPath();
        ctx.arc(rng() * width, rng() * height * 0.72, 1 + rng() * 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, height * 0.74, width, height * 0.26);
      break;
    }

    case 'space': {
      const space = ctx.createRadialGradient(width * 0.5, height * 0.45, 20, width * 0.5, height * 0.5, width * 0.8);
      space.addColorStop(0, '#1E1B4B');
      space.addColorStop(0.6, '#090D16');
      space.addColorStop(1, '#020617');
      ctx.fillStyle = space;
      ctx.fillRect(0, 0, width, height);

      // Nebula wash
      const neb = ctx.createRadialGradient(width * 0.3, height * 0.35, 10, width * 0.3, height * 0.35, width * 0.45);
      neb.addColorStop(0, 'rgba(124, 58, 237, 0.25)');
      neb.addColorStop(1, 'rgba(124, 58, 237, 0)');
      ctx.fillStyle = neb;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 110; i++) {
        ctx.globalAlpha = 0.2 + rng() * 0.8;
        ctx.beginPath();
        ctx.arc(rng() * width, rng() * height, 0.8 + rng() * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      break;
    }

    case 'ocean': {
      const water = ctx.createLinearGradient(0, 0, 0, height);
      water.addColorStop(0, '#0EA5E9');
      water.addColorStop(0.5, '#0284C7');
      water.addColorStop(1, '#0C4A6E');
      ctx.fillStyle = water;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 3;
      for (let i = 0; i < 18; i++) {
        const bx = rng() * width;
        const by = rng() * height;
        ctx.beginPath();
        ctx.arc(bx, by, 4 + rng() * 10, 0, Math.PI * 2);
        ctx.stroke();
      }
      break;
    }

    case 'forest': {
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#86EFAC');
      bg.addColorStop(0.6, '#22C55E');
      bg.addColorStop(1, '#14532D');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      break;
    }

    case 'snow': {
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#CBD5E1');
      bg.addColorStop(0.65, '#E2E8F0');
      bg.addColorStop(1, '#FFFFFF');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 70; i++) {
        ctx.beginPath();
        ctx.arc(rng() * width, rng() * height, 2 + rng() * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'rain': {
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#334155');
      bg.addColorStop(1, '#64748B');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 85; i++) {
        const rx = rng() * width;
        const ry = rng() * height;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 8, ry + 26);
        ctx.stroke();
      }
      break;
    }

    case 'studio':
    default: {
      const grad = ctx.createRadialGradient(width * 0.5, height * 0.42, 20, width * 0.5, height * 0.5, width * 0.72);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(1, '#E2E8F0');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      break;
    }
  }
}

function drawSubject(subject: SubjectId, ctx: CanvasRenderingContext2D, size: number, palette: ColorPalette, secondaryPalette: ColorPalette, style: RenderStyleId, rng: () => number, bright: boolean) {
  const dc = { ctx, size, palette, secondaryPalette, style, rng, bright };
  if (!drawSubjectPart1(subject, dc)) {
    drawSubjectPart2(subject, dc);
  }
}

function applyPostProcessStyle(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  style: RenderStyleId,
  rng: () => number
) {
  const { width, height } = canvas;

  if (style === 'pixel') {
    const pixelSize = Math.max(10, Math.round(Math.min(width, height) / 56));
    const smallW = Math.max(16, Math.floor(width / pixelSize));
    const smallH = Math.max(16, Math.floor(height / pixelSize));
    const offscreen = document.createElement('canvas');
    offscreen.width = smallW;
    offscreen.height = smallH;
    const octx = offscreen.getContext('2d');
    if (octx) {
      octx.imageSmoothingEnabled = false;
      octx.drawImage(canvas, 0, 0, smallW, smallH);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(offscreen, 0, 0, width, height);
      ctx.restore();
    }
  } else if (style === 'watercolor') {
    ctx.save();
    ctx.globalCompositeOperation = 'overlay';
    for (let i = 0; i < 42; i++) {
      const wx = rng() * width;
      const wy = rng() * height;
      const wr = 30 + rng() * 140;
      const g = ctx.createRadialGradient(wx, wy, 4, wx, wy, wr);
      g.addColorStop(0, 'rgba(255,255,255,0.22)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(wx, wy, wr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  } else if (style === 'geometric') {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    const step = Math.round(Math.min(width, height) / 9);
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + step, y + step);
        ctx.lineTo(x, y + step);
        ctx.closePath();
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

export function renderProceduralImage(
  canvas: HTMLCanvasElement,
  params: GenerationParams
): ParsedPrompt {
  const ratio = ASPECT_RATIOS.find((r) => r.id === params.aspectRatio) ?? ASPECT_RATIOS[0];
  canvas.width = ratio.width;
  canvas.height = ratio.height;

  const ctx = canvas.getContext('2d');
  const parsed = parsePrompt(params.prompt);
  if (!ctx) return parsed;

  const effectiveStyle = parsed.detectedStyle ?? params.style;
  const combinedSeed = (hashPrompt(parsed.normalized || 'default') ^ params.seed) >>> 0;
  const rng = createRng(combinedSeed);

  drawBackground(ctx, ratio.width, ratio.height, parsed.environment, effectiveStyle, rng);

  const baseUnit = Math.min(ratio.width, ratio.height);
  const scaleMod = parsed.sizeScale === 'large' ? 1.16 : parsed.sizeScale === 'small' ? 0.72 : 1.0;

  // Build subject instances (combining multi-subject + quantity)
  const instances: Array<{ subject: SubjectId; x: number; y: number; scale: number }> = [];
  if (parsed.subjects.length === 1) {
    const count = parsed.quantity;
    if (count === 1) {
      instances.push({
        subject: parsed.subjects[0],
        x: ratio.width * 0.5,
        y: ratio.height * (parsed.environment === 'table' ? 0.54 : 0.5),
        scale: 0.72 * scaleMod,
      });
    } else {
      const spread = ratio.width * 0.56;
      const startX = ratio.width * 0.5 - spread * 0.5;
      for (let i = 0; i < count; i++) {
        const t = count === 1 ? 0.5 : i / (count - 1);
        instances.push({
          subject: parsed.subjects[0],
          x: startX + t * spread,
          y: ratio.height * (parsed.environment === 'table' ? 0.56 : 0.52) + (i % 2 === 0 ? -10 : 12),
          scale: (0.56 / Math.sqrt(count * 0.75)) * scaleMod,
        });
      }
    }
  } else {
    const count = parsed.subjects.length;
    const spread = ratio.width * 0.54;
    const startX = ratio.width * 0.5 - spread * 0.5;
    parsed.subjects.forEach((subj, idx) => {
      const t = idx / (count - 1);
      instances.push({
        subject: subj,
        x: startX + t * spread,
        y: ratio.height * (parsed.environment === 'table' ? 0.56 : 0.52) + (idx % 2 === 0 ? -14 : 16),
        scale: 0.46 * scaleMod,
      });
    });
  }

  for (const inst of instances) {
    const subjDef = getSubjectDefinition(inst.subject);
    const resolvedColorId = parsed.primaryColor ?? subjDef.defaultColor;
    const palette = getColorPalette(resolvedColorId);
    const secondaryPalette = getColorPalette(parsed.secondaryColor ?? 'gold');

    ctx.save();
    ctx.translate(inst.x, inst.y);
    drawSubject(
      inst.subject,
      ctx,
      baseUnit * inst.scale,
      palette,
      secondaryPalette,
      effectiveStyle,
      rng,
      parsed.bright
    );
    ctx.restore();
  }

  applyPostProcessStyle(canvas, ctx, effectiveStyle, rng);
  return parsed;
}
