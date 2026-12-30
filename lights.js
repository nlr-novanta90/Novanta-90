(function initEdgeLights() {
  const container = document.getElementById('edgeLights');
  if (!container) return;

  const spacing = 54;
  const margin = 13;

  // Rustige RGB-kerstkleuren (geen felle neon-halo's)
  const softRgb = [
    { color: '#ffdf9e', glow: 'rgba(255, 214, 130, 0.55)' }, // warm goud
    { color: '#e85d5d', glow: 'rgba(232, 93, 93, 0.5)' },    // kerstrood
    { color: '#58b37b', glow: 'rgba(88, 179, 123, 0.5)' },   // dennengroen
    { color: '#7cb8e8', glow: 'rgba(124, 184, 232, 0.5)' },  // ijsblauw
    { color: '#f2c166', glow: 'rgba(242, 193, 102, 0.52)' }  // kaarslicht
  ];

  function ensureGarlandRails() {
    ['top', 'bottom', 'left', 'right'].forEach((side) => {
      const rail = document.createElement('div');
      rail.className = `garland-rail garland-${side}`;
      container.appendChild(rail);
    });
  }

  function addBulb(x, y, index) {
    const palette = softRgb[index % softRgb.length];
    const bulb = document.createElement('span');
    bulb.className = 'edge-bulb';
    bulb.style.left = x + 'px';
    bulb.style.top = y + 'px';
    bulb.style.setProperty('--bulb-color', palette.color);
    bulb.style.setProperty('--bulb-glow', palette.glow);
    bulb.style.setProperty('--dur', (2.8 + (index % 5) * 0.45) + 's');
    bulb.style.setProperty('--delay', ((index % 7) * -0.55) + 's');
    container.appendChild(bulb);
  }

  function buildPerimeter() {
    container.innerHTML = '';
    ensureGarlandRails();

    const w = window.innerWidth;
    const h = window.innerHeight;
    let idx = 0;

    for (let x = 26; x <= w - 26; x += spacing) addBulb(x, margin, idx++);
    for (let y = 46; y <= h - 46; y += spacing) addBulb(w - margin, y, idx++);
    for (let x = w - 26; x >= 26; x -= spacing) addBulb(x, h - margin, idx++);
    for (let y = h - 46; y > 46; y -= spacing) addBulb(margin, y, idx++);
  }

  // Heel lichte, rustige ademhaling langs de rand
  let sway = 0;
  function animateSway() {
    sway += 0.008;
    const x = Math.sin(sway) * 1.5;
    const y = Math.cos(sway * 0.7) * 1.5;
    container.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    requestAnimationFrame(animateSway);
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
    const colors = ['#ffd166', '#ef476f', '#06d6a0', '#7cb8e8', '#fff3c4'];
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
  animateSway();
  window.addEventListener('resize', buildPerimeter);
})();
