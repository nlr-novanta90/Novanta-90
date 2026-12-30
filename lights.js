(function initEdgeLights() {
  const container = document.getElementById('edgeLights');
  if (!container) return;

  const spacing = 46;
  const margin = 9;

  const warmPalette = [
    { color: '#fff1c2', glow: 'rgba(245, 196, 94, 0.65)' },
    { color: '#ffe39f', glow: 'rgba(235, 178, 72, 0.62)' },
    { color: '#ffd485', glow: 'rgba(224, 155, 62, 0.58)' }
  ];

  function addBulb(x, y, index) {
    const tone = warmPalette[index % warmPalette.length];
    const el = document.createElement('span');
    el.className = 'edge-bulb';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.setProperty('--bulb-color', tone.color);
    el.style.setProperty('--bulb-glow', tone.glow);
    el.style.setProperty('--dur', (2.2 + (index % 5) * 0.4) + 's');
    el.style.setProperty('--delay', ((index % 7) * -0.4) + 's');
    container.appendChild(el);
  }

  function buildPerimeter() {
    container.innerHTML = '';
    const w = window.innerWidth;
    const h = window.innerHeight;
    let idx = 0;

    for (let x = margin; x <= w - margin; x += spacing) addBulb(x, margin, idx++);
    for (let y = margin + spacing; y <= h - margin; y += spacing) addBulb(w - margin, y, idx++);
    for (let x = w - margin - spacing; x >= margin; x -= spacing) addBulb(x, h - margin, idx++);
    for (let y = h - margin - spacing; y > margin; y -= spacing) addBulb(margin, y, idx++);
  }

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 8;
    targetY = (e.clientY / window.innerHeight - 0.5) * 8;
  }, { passive: true });

  function animateDrift() {
    currentX += (targetX - currentX) * 0.05;
    currentY += (targetY - currentY) * 0.05;
    container.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
    requestAnimationFrame(animateDrift);
  }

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
    const colors = ['#ffd166', '#ffe8a3', '#8da399', '#f4a261', '#e9c46a'];
    const count = 20;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const dist = 42 + Math.random() * 78;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 12;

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
  animateDrift();
  window.addEventListener('resize', buildPerimeter);
})();
