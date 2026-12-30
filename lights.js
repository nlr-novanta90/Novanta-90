(function initEdgeLights() {
  const container = document.getElementById('edgeLights');
  if (!container) return;

  const spacing = 46; // afstand tussen lampjes in px
  const margin = 8;   // afstand tot rand van het scherm

  function addBulb(x, y, index) {
    const el = document.createElement('span');
    el.className = 'edge-bulb';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.setProperty('--dur', (1.8 + (index % 5) * 0.35) + 's');
    el.style.setProperty('--delay', ((index % 7) * -0.35) + 's');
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
    targetX = (e.clientX / window.innerWidth - 0.5) * 10;
    targetY = (e.clientY / window.innerHeight - 0.5) * 10;
  }, { passive: true });

  function animateDrift() {
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;
    container.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
    requestAnimationFrame(animateDrift);
  }

  buildPerimeter();
  animateDrift();
  window.addEventListener('resize', buildPerimeter);
})();
