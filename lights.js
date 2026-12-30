(function initEdgeLights() {
  const container = document.getElementById('edgeLights');
  if (!container) return;

  const SVG_NS = 'http://www.w3.org/2000/svg';

  // Exact de 5 klassieke kleuren van foto 1
  const bulbColors = [
    { color: '#ff3131', glow: '#ff3131', name: 'red' },
    { color: '#ff9015', glow: '#ff9015', name: 'orange' },
    { color: '#3182ff', glow: '#3182ff', name: 'blue' },
    { color: '#ffdd1b', glow: '#ffdd1b', name: 'yellow' },
    { color: '#2ecc51', glow: '#2ecc51', name: 'green' }
  ];

  function el(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    return node;
  }

  // Kleine subtiele dennentakjes zoals foto 3/4
  function addPineTwig(parent, cx, cy, angleDeg) {
    const g = el('g', {
      transform: `translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${angleDeg}) scale(0.85)`
    });
    const needleCount = 10;
    for (let i = 0; i < needleCount; i++) {
      const spread = ((i - (needleCount - 1) / 2) / ((needleCount - 1) / 2)) * 68;
      const len = 15 + (i % 3) * 4;
      g.appendChild(el('line', {
        x1: 0,
        y1: 0,
        x2: (Math.sin((spread * Math.PI) / 180) * len).toFixed(1),
        y2: (-Math.cos((spread * Math.PI) / 180) * len).toFixed(1),
        stroke: i % 2 === 0 ? '#1f4831' : '#336846',
        'stroke-width': '2.4',
        'stroke-linecap': 'round'
      }));
    }
    parent.appendChild(g);
  }

  function addBulbOnCord(parent, x, y, angleDeg, item, idx) {
    const g = el('g', {
      class: 'xmas-bulb-group',
      transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg})`,
      style: `--sway-dur:${(3.2 + (idx % 4) * 0.5).toFixed(2)}s; --delay:${((idx % 6) * -0.5).toFixed(2)}s;`
    });

    // Donkergroene/zwarte fitting (foto 1)
    g.appendChild(el('rect', {
      x: -3.5,
      y: 0,
      width: 7,
      height: 6,
      rx: 1,
      fill: '#152119'
    }));

    // Klassieke druppelvorm (foto 1)
    g.appendChild(el('path', {
      class: 'xmas-bulb-glass',
      d: 'M-4 5.5 C-6.2 10.8 -5.5 17.5 0 21 C5.5 17.5 6.2 10.8 4 5.5 Z',
      fill: item.color,
      style: `--glow-dur:${(2.0 + (idx % 3) * 0.4).toFixed(2)}s; --delay:${((idx % 5) * -0.4).toFixed(2)}s; --bulb-color:${item.glow};`
    }));

    // Glansstreepje aan de zijkant
    g.appendChild(el('ellipse', {
      cx: -1.8,
      cy: 12.5,
      rx: 1.2,
      ry: 3.5,
      fill: 'rgba(255,255,255,0.7)'
    }));

    parent.appendChild(g);

    // Af en toe een klein sprankelsterretje (foto 1)
    if (idx % 4 === 0) {
      const star = el('path', {
        class: 'xmas-star',
        d: 'M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5 Z',
        fill: '#ffffff',
        transform: `translate(${(x + 10).toFixed(1)}, ${(y + 11).toFixed(1)})`,
        style: `--star-dur:${(2.5 + (idx % 3) * 0.6).toFixed(2)}s; --delay:${((idx % 4) * -0.6).toFixed(2)}s;`
      });
      parent.appendChild(star);
    }
  }

  function buildPerimeter() {
    container.innerHTML = '';
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pad = 12;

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

    // Subtiele dennentakjes langs de randen en in de hoeken
    const pineStep = 48;
    for (let x = 32; x <= w - 32; x += pineStep) {
      addPineTwig(pineLayer, x, pad + 2, 180);
      addPineTwig(pineLayer, x, h - pad - 2, 0);
    }
    for (let y = 32; y <= h - 32; y += pineStep) {
      addPineTwig(pineLayer, pad + 2, y, 90);
      addPineTwig(pineLayer, w - pad - 2, y, -90);
    }

    // Golvend, doorlopend donker snoer (exact zoals foto 1)
    const topPath = `M ${pad} ${pad + 2} Q ${w * 0.25} ${pad + 12} ${w * 0.5} ${pad + 1} T ${w - pad} ${pad + 3}`;
    const rightPath = `M ${w - pad - 3} ${pad + 3} Q ${w - pad - 12} ${h * 0.35} ${w - pad - 1} ${h * 0.68} T ${w - pad - 3} ${h - pad - 3}`;
    const bottomPath = `M ${w - pad - 3} ${h - pad - 3} Q ${w * 0.72} ${h - pad - 12} ${w * 0.45} ${h - pad - 1} T ${pad} ${h - pad - 3}`;
    const leftPath = `M ${pad + 3} ${h - pad - 3} Q ${pad + 12} ${h * 0.65} ${pad + 1} ${h * 0.32} T ${pad + 3} ${pad + 2}`;

    [topPath, rightPath, bottomPath, leftPath].forEach((d) => {
      cordLayer.appendChild(el('path', {
        d,
        fill: 'none',
        stroke: '#101612',
        'stroke-width': '2.2',
        'stroke-linecap': 'round'
      }));
    });

    // Druppellampjes in de 5 kleuren van foto 1
    const bulbStep = 46;
    let idx = 0;

    for (let x = 32; x <= w - 32; x += bulbStep) {
      const waveY = pad + 6 + Math.sin(idx * 1.1) * 4;
      addBulbOnCord(bulbLayer, x, waveY, 0, bulbColors[idx % bulbColors.length], idx++);
    }
    for (let y = 52; y <= h - 52; y += bulbStep) {
      const waveX = w - pad - 6 - Math.sin(idx * 1.1) * 4;
      addBulbOnCord(bulbLayer, waveX, y, 90, bulbColors[idx % bulbColors.length], idx++);
    }
    for (let x = w - 32; x >= 32; x -= bulbStep) {
      const waveY = h - pad - 6 - Math.sin(idx * 1.1) * 4;
      addBulbOnCord(bulbLayer, x, waveY, 180, bulbColors[idx % bulbColors.length], idx++);
    }
    for (let y = h - 52; y > 52; y -= bulbStep) {
      const waveX = pad + 6 + Math.sin(idx * 1.1) * 4;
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
    const colors = ['#ffdd1b', '#ff3131', '#2ecc51', '#3182ff', '#ff9015'];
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

  buildPerimeter();
  window.addEventListener('resize', buildPerimeter);
})();
