import {letters} from '@/content/letters';

type Point = {ox: number; oy: number; x: number; y: number; vx: number; vy: number; on: boolean};
type Op = [string, ...number[]];
type Pointer = {sx: number; sy: number; x: number; y: number};
export type Phase = 'trace' | 'code' | 'product';

const [BX, BY, BW, BH] = letters.box;
// Línea base, altura de la x, altura de las mayúsculas y ascendentes
const METRICS = [0, 1080, 1440, 1500];

/**
 * Portada: a la izquierda de la franja se ven los trazos, dentro el código y a la derecha
 * el resultado. Los puntos son los nodos reales de cada letra y se mueven con un resorte.
 * Solo dibuja cuando algo cambia.
 */
export class LineEngine {
  private points: Point[] = [];
  private ops: Op[] = [];
  private band = 0.46;
  private goal = 0.46;
  private intro: boolean;
  private start = 0;
  private raf = 0;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private k = 1;
  private dx = 0;
  private dy = 0;
  private pointer: Pointer | null = null;
  private grabbed = -1;
  private hovered = -1;
  private dragging = false;
  private dim: HTMLImageElement;
  private light: HTMLImageElement;
  private font: string;
  private observer: ResizeObserver;
  private abort = new AbortController();
  private last = '';
  private colors = {ink: '', metal: '', accent: '', trace: '', guide: '', handle: '', fill: '', code: '', codeFill: '', tint: ''};

  constructor(
    private canvas: HTMLCanvasElement,
    private calm: boolean,
    private onChange: (value: number, phase: Phase) => void
  ) {
    for (const [, c, args] of letters.d.matchAll(/([MLQZ])([^MLQZ]*)/g)) {
      const n = args.match(/-?[\d.]+/g)?.map(Number) ?? [];
      const op: Op = [c];
      for (let i = 0; i < n.length; i += 2) {
        op.push(this.points.length);
        this.points.push({ox: n[i], oy: n[i + 1], x: n[i], y: n[i + 1], vx: 0, vy: 0, on: i === n.length - 2});
      }
      this.ops.push(op);
    }
    this.readColors();
    this.intro = !calm;
    this.font = `500 14px ${getComputedStyle(canvas).fontFamily}`;
    this.dim = this.load('/images/hero/codigo-dim.webp');
    this.light = this.load('/images/hero/codigo-luz.webp');
    this.listen();
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(canvas);
  }

  /** Lleva la franja a una posición, de 0 (producto) a 1 (trazo). */
  moveTo(value: number) {
    this.intro = false;
    this.goal = Math.max(0, Math.min(1, value));
    this.wake();
  }

  /** Vuelve a leer los colores del tema y redibuja. */
  refresh() {
    this.readColors();
    this.wake();
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.observer.disconnect();
    this.abort.abort();
  }

  private readColors() {
    const style = getComputedStyle(this.canvas);
    const get = (name: string) => style.getPropertyValue(name).trim();
    this.colors = {
      ink: get('--color-ink'),
      metal: get('--color-metal'),
      accent: get('--color-accent'),
      trace: get('--hero-trace'),
      guide: get('--hero-guide'),
      handle: get('--hero-handle'),
      fill: get('--color-cobalt'),
      code: get('--hero-code'),
      codeFill: get('--hero-code-fill'),
      tint: get('--hero-tint')
    };
  }

  private load(src: string) {
    const image = new Image();
    image.onload = () => this.wake();
    image.src = src;
    return image;
  }

  private resize() {
    const {canvas} = this;
    this.w = canvas.offsetWidth;
    this.h = canvas.offsetHeight;
    this.dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(this.w * this.dpr);
    canvas.height = Math.round(this.h * this.dpr);
    this.k = this.w / BW;
    this.dx = -BX * this.k;
    this.dy = this.h / 2 - (BY + BH / 2) * this.k;
    if (this.w) this.paint();
    this.wake();
  }

  private wake() {
    if (!this.raf && this.w && !this.abort.signal.aborted) this.raf = requestAnimationFrame((t) => this.frame(t));
  }

  private px(i: number): [number, number] {
    const p = this.points[i];
    return [p.x * this.k + this.dx, p.y * this.k + this.dy];
  }

  /** Bordes de la franja. Se cierra en los extremos para dejar ver todo el trazo o todo el producto. */
  private edges(): [number, number] {
    const half = 0.17 * Math.min(1, 6 * Math.min(this.band, 1 - this.band));
    return [(this.band - half) * this.w, (this.band + half) * this.w];
  }

  private frame(t: number) {
    this.raf = 0;
    let moving = false;

    if (this.intro) {
      this.start ||= t;
      const p = Math.min(1, (t - this.start) / 1900);
      this.band = this.goal = 1 - 0.54 * (1 - (1 - p) ** 4);
      if (p < 1) moving = true;
      else this.intro = false;
    } else {
      const d = this.goal - this.band;
      if (Math.abs(d) > 0.0004) {
        this.band += this.calm ? d : d * 0.2;
        moving = true;
      } else this.band = this.goal;
    }

    if (this.settle()) moving = true;
    this.paint();
    if (!this.intro) {
      const value = Math.round(this.band * 100);
      const phase: Phase = this.band > 0.72 ? 'trace' : this.band < 0.24 ? 'product' : 'code';
      if (`${value}${phase}` !== this.last) {
        this.last = `${value}${phase}`;
        this.onChange(value, phase);
      }
    }
    if (moving) this.wake();
  }

  /** Avanza los resortes. Devuelve si algún punto sigue en movimiento. */
  private settle() {
    const unit = 1 / this.k;
    const m = this.pointer;
    const g = this.grabbed >= 0 ? this.points[this.grabbed] : null;
    const reach = 130 * unit;
    const spread = (0.11 * BW) ** 2 * 0.5;
    const repel = m && !g && !this.calm && this.hovered < 0 && !this.dragging;
    let moving = false;

    for (const p of this.points) {
      let tx = p.ox;
      let ty = p.oy;
      if (g && m) {
        const weight = Math.exp(-((p.ox - g.ox) ** 2 + (p.oy - g.oy) ** 2) / spread);
        tx += (m.x - g.ox) * weight;
        ty += (m.y - g.oy) * weight;
      } else if (repel) {
        const ax = p.ox - m.x;
        const ay = p.oy - m.y;
        const q = Math.hypot(ax, ay) || 1;
        if (q < reach) {
          const f = (1 - q / reach) ** 2 * 13 * unit;
          tx += (ax / q) * f;
          ty += (ay / q) * f;
        }
      }
      if (this.calm) {
        p.x = tx;
        p.y = ty;
        continue;
      }
      p.vx = (p.vx + (tx - p.x) * 0.16) * 0.78;
      p.vy = (p.vy + (ty - p.y) * 0.16) * 0.78;
      p.x += p.vx;
      p.y += p.vy;
      if (Math.abs(p.vx) + Math.abs(p.vy) > unit * 0.04) moving = true;
    }
    return moving;
  }

  private outline() {
    const path = new Path2D();
    for (const [c, a, b] of this.ops) {
      if (c === 'M') path.moveTo(...this.px(a));
      else if (c === 'L') path.lineTo(...this.px(a));
      else if (c === 'Q') path.quadraticCurveTo(...this.px(a), ...this.px(b));
      else path.closePath();
    }
    return path;
  }

  private paint() {
    const c = this.canvas.getContext('2d');
    if (!c) return;
    const {w, h} = this;
    const path = this.outline();
    const [a, b] = this.edges();
    const inside = (x: number, width: number, draw: () => void) => {
      if (width <= 0) return;
      c.save();
      c.beginPath();
      c.rect(x, 0, width, h);
      c.clip();
      draw();
      c.restore();
    };

    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.fillStyle = this.colors.metal;
    c.fillRect(0, 0, w, h);
    c.fillStyle = this.colors.ink;
    c.fill(path);
    inside(a, b - a, () => this.paintCode(c, path));
    inside(0, a, () => this.paintTrace(c, path, a));
    this.paintKnob(c, (a + b) / 2, h - 62);
  }

  private paintCode(c: CanvasRenderingContext2D, path: Path2D) {
    const scale = Math.max(this.w, 900) / 1360;
    const height = 816 * scale;
    const offset = -((this.band * 420) % height);
    const tile = (image: HTMLImageElement) => {
      if (!image.complete || !image.naturalWidth) return;
      for (let y = offset; y < this.h; y += height) c.drawImage(image, 0, y, 1360 * scale, height);
    };
    const {code, codeFill, tint} = this.colors;
    // Conserva la luz del código y le pone el tono de la paleta
    const recolor = () => {
      if (!tint) return;
      c.globalCompositeOperation = 'color';
      c.fillStyle = tint;
      c.fillRect(0, 0, this.w, this.h);
      c.globalCompositeOperation = 'source-over';
    };
    c.fillStyle = code;
    c.fillRect(0, 0, this.w, this.h);
    tile(this.dim);
    recolor();
    c.save();
    c.clip(path);
    c.fillStyle = codeFill;
    c.fillRect(0, 0, this.w, this.h);
    tile(this.light);
    recolor();
    c.restore();
  }

  private paintTrace(c: CanvasRenderingContext2D, path: Path2D, edge: number) {
    const {w, h} = this;
    const {accent, trace, guide} = this.colors;
    const small = w < 700;
    c.fillStyle = trace;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = guide;
    c.lineWidth = 1;
    c.beginPath();
    for (const metric of METRICS) {
      const y = Math.round(-metric * this.k + this.dy) + 0.5;
      c.moveTo(0, y);
      c.lineTo(w, y);
    }
    c.stroke();
    c.fill(path);
    c.strokeStyle = accent;
    c.lineWidth = 1.6;
    c.stroke(path);

    if (!small) this.paintHandles(c);

    this.points.forEach((p, i) => {
      if (!p.on) return;
      const [x, y] = this.px(i);
      const near = Math.max(0, 1 - (edge - x) / (w * 0.16));
      const hot = i === this.hovered || i === this.grabbed;
      const size = (small ? 2 : 5) + near * (small ? 2 : 6) + (hot ? 5 : 0);
      c.lineWidth = 1.4;
      c.strokeStyle = accent;
      c.fillStyle = hot || near > 0.25 ? accent : trace;
      c.beginPath();
      c.rect(x - size / 2, y - size / 2, size, size);
      c.fill();
      c.stroke();
      if (hot && !small) this.paintLabel(c, p, x, y, edge);
    });
  }

  private paintHandles(c: CanvasRenderingContext2D) {
    let last = 0;
    c.strokeStyle = c.fillStyle = this.colors.handle;
    c.lineWidth = 1;
    for (const op of this.ops) {
      if (op[0] === 'Q') {
        const control = this.px(op[1]!);
        c.beginPath();
        c.moveTo(...this.px(last));
        c.lineTo(...control);
        c.lineTo(...this.px(op[2]!));
        c.stroke();
        c.beginPath();
        c.arc(...control, 2.2, 0, 7);
        c.fill();
      }
      if (op.length > 1) last = op[op.length - 1] as number;
    }
  }

  private paintLabel(c: CanvasRenderingContext2D, p: Point, x: number, y: number, edge: number) {
    const text = `${Math.round(p.x)}, ${Math.round(-p.y)}`;
    c.font = this.font;
    const width = c.measureText(text).width + 16;
    const left = x + 12 + width > edge - 4 ? x - 12 - width : x + 12;
    c.fillStyle = this.colors.fill;
    c.fillRect(left, y - 34, width, 25);
    c.fillStyle = '#FFFFFF';
    c.fillText(text, left + 8, y - 16.5);
  }

  private paintKnob(c: CanvasRenderingContext2D, x: number, y: number) {
    c.fillStyle = this.colors.fill;
    c.beginPath();
    c.arc(x, y, 24, 0, 7);
    c.fill();
    c.strokeStyle = '#FFFFFF';
    c.lineWidth = 1.8;
    c.lineCap = c.lineJoin = 'round';
    c.beginPath();
    for (const side of [-1, 1]) {
      c.moveTo(x + 4 * side, y - 5);
      c.lineTo(x + 9 * side, y);
      c.lineTo(x + 4 * side, y + 5);
    }
    c.stroke();
  }

  private locate(e: PointerEvent): Pointer {
    const box = this.canvas.getBoundingClientRect();
    const sx = e.clientX - box.left;
    const sy = e.clientY - box.top;
    return {sx, sy, x: (sx - this.dx) / this.k, y: (sy - this.dy) / this.k};
  }

  /** Nodo más cercano, medido desde su posición original para que no huya del cursor. */
  private hit(p: Pointer, radius: number) {
    if (p.sx > this.edges()[0]) return -1;
    let best = -1;
    let distance = radius;
    this.points.forEach((q, i) => {
      if (!q.on) return;
      const n = Math.hypot(q.ox * this.k + this.dx - p.sx, q.oy * this.k + this.dy - p.sy);
      if (n < distance) {
        distance = n;
        best = i;
      }
    });
    return best;
  }

  private listen() {
    const {canvas} = this;
    const {signal} = this.abort;
    const on = (type: string, run: (e: PointerEvent) => void) =>
      canvas.addEventListener(type, (e) => run(e as PointerEvent), {signal});
    const release = () => {
      this.dragging = false;
      this.grabbed = -1;
      this.wake();
    };

    on('pointerdown', (e) => {
      canvas.setPointerCapture(e.pointerId);
      this.intro = false;
      this.pointer = this.locate(e);
      this.grabbed = this.hit(this.pointer, e.pointerType === 'touch' ? 26 : 18);
      if (this.grabbed < 0) {
        this.dragging = true;
        this.moveTo(this.pointer.sx / this.w);
      }
      canvas.style.cursor = this.grabbed < 0 ? 'ew-resize' : 'grabbing';
      this.wake();
    });
    on('pointermove', (e) => {
      this.pointer = this.locate(e);
      if (this.dragging) this.moveTo(this.pointer.sx / this.w);
      else if (this.grabbed < 0) {
        this.hovered = this.hit(this.pointer, 18);
        canvas.style.cursor = this.hovered < 0 ? 'ew-resize' : 'grab';
      }
      this.wake();
    });
    on('pointerup', (e) => {
      release();
      if (e.pointerType === 'touch') this.pointer = null;
    });
    on('pointercancel', () => {
      this.pointer = null;
      release();
    });
    on('pointerleave', () => {
      if (this.dragging || this.grabbed >= 0) return;
      this.pointer = null;
      this.hovered = -1;
      this.wake();
    });
  }
}
