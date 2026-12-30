(function initEdgeLights() {
  const container = document.getElementById('edgeLights');
  if (!container) return;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const bulbColors = ['#ff3b3b', '#35d05b', '#3b8aff', '#ffd43b', '#d946ef'];

  function el(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    return node;
  }

  function addPineClump(parent, cx, cy, angleDeg, scale = 1, seed = 0) {
    const g = el('g', {
      transform: `translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${angleDeg}) scale(${scale.toFixed(2)})`
    });

    // Dichte, gelaagde naaldbundels zoals foto 3 en 4 (donkergroen + zacht grijsgroene punten)
    const count = 13;
    for (let i = 0; i < count; i++) {
      const spread = ((i - (count - 1) / 2) / ((count - 1) / 2)) * 78;
      const len = 18 + ((i * 7 + seed * 3) % 10);
      const tone = i % 3 === 0 ? '#688272' : (i % 2 === 0 ? '#2b593f' : '#1e422e');
      g.appendChild(el('line', {
        x1: 0,
        y1: 0,
        x2: (Math.sin((spread * Math.PI) / 180) * len).toFixed(1),
        y2: (-Math.cos((spread * Math.PI) / 180) * len).toFixed(1),
        stroke: tone,
        'stroke-width': i % 3 === 0 ? '2.4' : '3.1',
        'stroke-linecap': 'round'
      }));
    }
    parent.appendChild(g);
  }

  function addBulbOnCord(parent, x, y, angleDeg, color, idx) {
    const g = el('g', {
      class: 'xmas-bulb-group',
      transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg})`,
      style: `--swing-dur:${(3.8 + (idx % 5) * 0.45).toFixed(2)}s; --delay:${((idx % 7) * -0.45).toFixed(2)}s;`
    });

    // Fitting
    g.appendChild(el('rect', {
      x: -3.2,
      y: 0,
      width: 6.4,
      height: 5.5,
      rx: 1.2,
      fill: '#23272a'
    }));

    // Druppelvormig kerstlampje (zoals foto 1 en 2)
    g.appendChild(el('path', {
      class: 'xmas-bulb-glass',
      d: 'M-3.5 5.2 C-5.8 10.5 -5.4 16.5 0 19.5 C5.4 16.5 5.8 10.5 3.5 5.2 Z',
      fill: color,
      style: `--glow-dur:${(2.2 + (idx % 4) * 0.5).toFixed(2)}s;`
    }));

    // Glansstreepje
    g.appendChild(el('ellipse', {
      cx: -1.6,
      cy: 11.5,
      rx: 1.1,
      ry: 3.3,
      fill: 'rgba(255,255,255,0.65)'
    }));

    parent.appendChild(g);

    // Af en toe een klein sprankelsterretje naast de lampjes
    if (idx % 4 === 1) {
      const star = el('path', {
        class: 'xmas-star',
        d: 'M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5 Z',
        fill: '#fff6d6',
        transform: `translate(${(x + 8).toFixed(1)}, ${(y + 10).toFixed(1)})`,
        style: `--star-dur:${(2.8 + (idx % 3) * 0.6).toFixed(2)}s; --delay:${((idx % 5) * -0.5).toFixed(2)}s;`
      });
      parent.appendChild(star);
    }
  }

  function buildEdge() {
    container.innerHTML = '';
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pad = 16;

    const svg = el('svg', {
      class: 'edge-svg',
      viewBox: `0 0 ${w} ${h}`,
      preserveAspectRatio: 'none'
    });

    const pineLayer = el('g');
    const cordLayer = el('g');
    const bulbLayer = el('g');
    svg.appendChild(pineLayer);
    svg.appendChild(cordLayer);
    svg.appendChild(bulbLayer);

    // Slingerend snoer langs de vier randen
    const topPath = `M ${pad} ${pad + 4} Q ${w * 0.25} ${pad + 18} ${w * 0.5} ${pad + 3} T ${w - pad} ${pad + 6}`;
    const rightPath = `M ${w - pad - 4} ${pad + 6} Q ${w - pad - 18} ${h * 0.35} ${w - pad - 3} ${h * 0.68} T ${w - pad - 6} ${h - pad - 4}`;
    const bottomPath = `M ${w - pad - 6} ${h - pad - 4} Q ${w * 0.72} ${h - pad - 18} ${w * 0.45} ${h - pad - 3} T ${pad} ${h - pad - 6}`;
    const leftPath = `M ${pad + 4} ${h - pad - 6} Q ${pad + 18} ${h * 0.65} ${pad + 3} ${h * 0.32} T ${pad + 6} ${pad + 4}`;

    [topPath, rightPath, bottomPath, leftPath].forEach((d) => {
      cordLayer.appendChild(el('path', {
        d,
        fill: 'none',
        stroke: '#1e2421',
        'stroke-width': '2.1',
        'stroke-linecap': 'round'
      }));
    });

    // Dennentakken langs boven, onder, links en rechts
    const pineStep = 34;
    let seed = 0;
    for (let x = 18; x <= w - 18; x += pineStep) {
      addPineClump(pineLayer, x, 14, 178, 1.05, seed++);
      addPineClump(pineLayer, x, h - 14, 2, 1.05, seed++);
    }
    for (let y = 38; y <= h - 38; y += pineStep) {
      addPineClump(pineLayer, 14, y, 88, 1.05, seed++);
      addPineClump(pineLayer, w - 14, y, -88, 1.05, seed++);
    }

    // Druppellampjes langs alle randen
    const bulbStep = 44;
    let idx = 0;
    for (let x = 36; x <= w - 36; x += bulbStep) {
      const waveY = pad + 8 + Math.sin(idx * 1.1) * 5;
      addBulbOnCord(bulbLayer, x, waveY, 0, bulbColors[idx % bulbColors.length], idx++);
    }
    for (let y = 62; y <= h - 62; y += bulbStep) {
      const waveX = w - pad - 8 - Math.sin(idx * 1.1) * 5;
      addBulbOnCord(bulbLayer, waveX, y, 90, bulbColors[idx % bulbColors.length], idx++);
    }
    for (let x = w - 36; x >= 36; x -= bulbStep) {
      const waveY = h - pad - 8 - Math.sin(idx * 1.1) * 5;
      addBulbOnCord(bulbLayer, x, waveY, 180, bulbColors[idx % bulbColors.length], idx++);
    }
    for (let y = h - 62; y > 62; y -= bulbStep) {
      const waveX = pad + 8 + Math.sin(idx * 1.1) * 5;
      addBulbOnCord(bulbLayer, waveX, y, 270, bulbColors[idx % bulbColors.length], idx++);
    }

    container.appendChild(svg);
  }

  // Vuurwerk-burst bij het afvinken van een taak
  window.triggerTaskFireworks = function triggerTaskFireworks(anchorEl) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let layer = document.getElementById('fireworkLayer');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'fireworkLayer';
      layer.className = 'firework-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }

    const rect = anchorEl && anchorEl.getBoundingClientRect
      ? anchorEl.getBoundingClientRect()
      : { left: window.innerWidth * 0.5, top: window.innerHeight * 0.4, width: 0, height: 0 };

    const originX = rect.left + rect.width * 0.5;
    const originY = rect.top + rect.height * 0.5;
    const colors = ['#ffd43b', '#ff3b3b', '#35d05b', '#3b8aff', '#d946ef'];
    const count = 24;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const dist = 48 + Math.random() * 88;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 14;

      const spark = document.createElement('span');
      spark.className = 'spark';
      spark.style.left = originX + 'px';
      spark.style.top = originY + 'px';
      spark.style.setProperty('--spark-color', colors[i % colors.length]);
      spark.style.setProperty('--dx', dx.toFixed(1) + 'px');
      spark.style.setProperty('--dy', dy.toFixed(1) + 'px');
      layer.appendChild(spark);

      setTimeout(() => spark.remove(), 840);
    }
  };

  buildEdge();
  window.addEventListener('resize', buildEdge);
})();
