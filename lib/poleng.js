// Kain poleng "Rwa Bhineda" reveal.
// The incoming photo opens through a checker of soft-cornered squares, in two beats:
// the "dark" squares of the poleng cloth cascade diagonally from an origin corner,
// then the "light" squares complete the picture. Only clip-path is animated.
import gsap from 'gsap';

const decoded = new Map();
export function preload(src) {
  if (!decoded.has(src)) {
    const img = new Image();
    img.src = src;
    decoded.set(src, img.decode().catch(() => {}));
  }
  return decoded.get(src);
}

/**
 * @param {HTMLElement} layer  absolutely-filled element that receives the tiles
 * @param {object} o
 *   src, pos (object-position), cols, origin ('bl'|'tr'|'br'|'tl'), lightFirst,
 *   duration (total seconds), reduced (bool)
 * @returns {Promise<void>} resolves when the incoming photo fully covers the layer
 */
export function polengReveal(layer, o) {
  const { src, pos = '50% 50%', cols = 6, origin = 'bl', lightFirst = false, duration = 1.9, reduced = false } = o;
  const w = layer.clientWidth;
  const h = layer.clientHeight;
  const frag = document.createDocumentFragment();
  const bg = `url("${src}") ${pos} / cover no-repeat`;

  if (reduced || !w || !h) {
    const veil = document.createElement('div');
    veil.className = 'poleng-tile';
    Object.assign(veil.style, { inset: '0', opacity: '0' });
    const inner = document.createElement('div');
    inner.className = 'poleng-img';
    Object.assign(inner.style, { width: `${w}px`, height: `${h}px`, background: bg });
    veil.appendChild(inner);
    layer.appendChild(veil);
    return new Promise((resolve) => {
      gsap.to(veil, { opacity: 1, duration: 0.6, ease: 'sine.inOut', onComplete: resolve });
    });
  }

  const size = Math.ceil(w / cols);
  const rows = Math.ceil(h / size);
  const tiles = [];
  const maxD = cols - 1 + rows - 1 || 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tile = document.createElement('div');
      tile.className = 'poleng-tile';
      const x = c * size;
      const y = r * size;
      // +1px overlap so the finished mosaic has no hairline seams
      Object.assign(tile.style, {
        left: `${x}px`, top: `${y}px`, width: `${size + 1}px`, height: `${size + 1}px`,
        clipPath: 'inset(50% 50% 50% 50% round 6px)',
      });
      const inner = document.createElement('div');
      inner.className = 'poleng-img';
      Object.assign(inner.style, { width: `${w}px`, height: `${h}px`, transform: `translate(${-x}px, ${-y}px)`, background: bg });
      tile.appendChild(inner);
      frag.appendChild(tile);
      const dc = origin === 'tr' || origin === 'br' ? cols - 1 - c : c;
      const dr = origin === 'bl' || origin === 'br' ? rows - 1 - r : r;
      const dark = (r + c) % 2 === 0;
      tiles.push({ el: tile, d: (dc + dr) / maxD, beat: dark !== lightFirst ? 0 : 1 });
    }
  }
  layer.appendChild(frag);

  const beat = duration * 0.47; // ~0.9s each, overlapping
  const spread = beat * 0.55;
  const tileDur = beat - spread;
  const tl = gsap.timeline();
  for (const t of tiles) {
    tl.to(
      t.el,
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: tileDur, ease: 'power2.inOut' },
      t.beat * (beat - 0.15) + t.d * spread
    );
  }
  return new Promise((resolve) => tl.eventCallback('onComplete', resolve));
}

export function clearLayer(layer) {
  while (layer.firstChild) layer.removeChild(layer.firstChild);
}
