"use strict";

// Split the sheet at the crease. The lifted side is then mapped around
// the crease, with its curvature easing into the flat reverse of the paper.
function clipSheet(points, distance, keep) {
  const result = [];
  for (let index = 0; index < points.length; index++) {
    const a = points[index];
    const b = points[(index + 1) % points.length];
    const aDistance = distance(a);
    const bDistance = distance(b);
    const aInside = keep * aDistance >= 0;
    const bInside = keep * bDistance >= 0;
    if (aInside) result.push(a);
    if (aInside !== bInside) {
      const ratio = aDistance / (aDistance - bDistance);
      result.push({ x: a.x + (b.x - a.x) * ratio, y: a.y + (b.y - a.y) * ratio });
    }
  }
  return result;
}

class PageCurl {
  constructor(sheet, canvas) {
    this.sheet = sheet;
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
  }

  draw(width, height, direction, fromTop, pull, lift) {
    if (pull < 1) {
      this.clear();
      return;
    }

    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const pixelsWide = Math.ceil(width * scale);
    const pixelsHigh = Math.ceil(height * scale);
    if (this.canvas.width !== pixelsWide || this.canvas.height !== pixelsHigh) {
      this.canvas.width = pixelsWide;
      this.canvas.height = pixelsHigh;
    }
    this.canvas.hidden = false;
    const ctx = this.context;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const corner = { x: direction > 0 ? width : 0, y: fromTop ? 0 : height };
    const dx = direction * pull;
    const dy = fromTop ? -lift : lift;
    const length = Math.hypot(dx, dy);
    const nx = dx / length;
    const ny = dy / length;
    const mid = { x: corner.x - dx / 2, y: corner.y - dy / 2 };
    const distance = (point) => (point.x - mid.x) * nx + (point.y - mid.y) * ny;
    const bounds = [{ x: 0, y: 0 }, { x: width, y: 0 }, { x: width, y: height }, { x: 0, y: height }];
    const flat = clipSheet(bounds, distance, -1);
    const lifted = clipSheet(bounds, distance, 1);
    this.sheet.style.clipPath = flat.length > 2
      ? `polygon(${flat.map(({ x, y }) => `${x.toFixed(2)}px ${y.toFixed(2)}px`).join(",")})`
      : "inset(50%)";
    if (lifted.length < 3) return;

    const depth = Math.max(...lifted.map(distance));
    const radius = Math.max(5, Math.min(42, length * .16));
    const bend = (point) => {
      const d = distance(point);
      const offset = -2 * d + radius * (1 - Math.exp(-d / radius)) * .85;
      return { x: point.x + nx * offset, y: point.y + ny * offset };
    };

    ctx.save();
    ctx.beginPath();
    for (let index = 0; index < lifted.length; index++) {
      const a = lifted[index];
      const b = lifted[(index + 1) % lifted.length];
      const segments = Math.max(1, Math.ceil(Math.hypot(a.x - b.x, a.y - b.y) / 9));
      for (let step = 0; step < segments; step++) {
        const t = step / segments;
        const point = bend({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
        if (!index && !step) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
      }
    }
    ctx.closePath();

    const shadeWidth = Math.max(2, Math.min(depth * .95, radius * 2.5));
    const paper = ctx.createLinearGradient(
      mid.x, mid.y, mid.x - nx * shadeWidth, mid.y - ny * shadeWidth
    );
    paper.addColorStop(0, "#a9997c");
    paper.addColorStop(.27, "#d5c6a9");
    paper.addColorStop(.62, "#fff7e8");
    paper.addColorStop(1, "#eee4d1");
    ctx.shadowColor = "rgba(49, 34, 18, .46)";
    ctx.shadowBlur = Math.min(29, 8 + radius * .5) * scale;
    ctx.shadowOffsetX = -nx * 3 * scale;
    ctx.shadowOffsetY = 5 * scale;
    ctx.fillStyle = paper;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(107, 82, 48, .27)";
    ctx.lineWidth = .8;
    ctx.stroke();
    ctx.restore();
  }

  clear() {
    this.sheet.style.removeProperty("clip-path");
    this.canvas.hidden = true;
  }
}
