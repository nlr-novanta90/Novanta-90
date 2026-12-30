(function initEdgeLights() {
  const container = document.getElementById('edgeLights');
  if (!container) return;

  const spacing = 42;
  const margin = 10;

  const rgbPalette = [
    { color: '#ff1e42', glow: 'rgba(255, 30, 66, 0.95)' },
    { color: '#00ff66', glow: 'rgba(0, 255, 102, 0.95)' },
    { color: '#1e90ff', glow: 'rgba(30, 144, 255, 0.95)' },
    { color: '#ffe600', glow: 'rgba(255, 230, 0, 0.98)' },
    { color: '#ff00e5', glow: 'rgba(255, 0, 229, 0.95)' },
    { color: '#00f5ff', glow: 'rgba(0, 245, 255, 0.95)' }
  ];

  function createBranchSvg(angleDeg) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 120 44');
    svg.classList.add('edge-branch');
    svg.style.setProperty('--rot', angleDeg + 'deg');

    const stem = document.createElementNS(svgNS, 'path');
    stem.setAttribute('d', 'M6 26 Q60 18 114 24');
    stem.setAttribute('stroke', '#3b281c');
    stem.setAttribute('stroke-width', '3.2');
    stem.setAttribute('fill', 'none');
    stem.setAttribute('stroke-linecap', 'round');
    svg.appendChild(stem);

    const needleCoords = [
      [20, 24, -48], [32, 22, -55], [46, 21, -45], [60, 21, -52], [74, 21, -44], [88, 22, -50], [100, 23, -42],
      [24, 26, 48],  [38, 24, 55],  [52, 23, 46],  [66, 23, 52],  [80, 24, 45],  [94, 25, 50]
    ];

    needleCoords.forEach(([x, y, rot], i) => {
      const needle = document.createElementNS(svgNS, 'path');
      needle.setAttribute('d', `M${x} ${y} L${x + 11} ${y - 12} L${x + 3} ${y + 1} Z`);
      needle.setAttribute('fill', i % 2 === 0 ? '#1f5c39' : '#2f7d4e');
      needle.setAttribute('transform', `rotate(${rot} ${x} ${y})`);
      svg.appendChild(needle);
    });

    return svg;
  }

  function addNode(x, y, index, edgeAngle) {
    const branch = createBranchSvg(edgeAngle + (index % 2 === 0 ? 14 : -14));
    branch.style.left = x + 'px';
    branch.style.top = y + 'px';
    container.appendChild(branch);

    const palette = rgbPalette[index % rgbPalette.length];
    const bulb = document.createElement('span');
    bulb.className = 'edge-bulb';
    bulb.style.left = x + 'px';
    bulb.style.top = y + 'px';
    bulb.style.setProperty('--bulb-color', palette.color);
    bulb.style.setProperty('--bulb-glow', palette.glow);
    bulb.style.setProperty('--dur', (1.25 + (index % 5) * 0.25) + 's');
    bulb.style.setProperty('--delay', ((index % 7) * -0.25) + 's');
    bulb.style.setProperty('--cycle', (6.5 + (index % 4) * 1.4) + 's');
    container.appendChild(bulb);
  }

  function buildPerimeter() {
    container.innerHTML = '';
    const w = window.innerWidth;
    const h = window.innerHeight;
    let idx = 0;

    for (let x = margin; x <= w - margin; x += spacing) addNode(x, margin, idx++, 0);
    for (let y = margin + spacing; y <= h - margin; y += spacing) addNode(w - margin, y, idx++, 90);
    for (let x = w - margin - spacing; x >= margin; x -= spacing) addNode(x, h - margin, idx++, 180);
    for (let y = h - margin - spacing; y > margin; y -= spacing) addNode(margin, y, idx++, 270);
  }

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let driftOffset = 0;

  window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 12;
    targetY = (e.clientY / window.innerHeight - 0.5) * 12;
  }, { passive: true });

  function animateDrift() {
    driftOffset += 0.018;
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;
    const swayX = currentX + Math.sin(driftOffset) * 3.5;
    const swayY = currentY + Math.cos(driftOffset * 0.85) * 3.5;
    container.style.transform = `translate3d(${swayX.toFixed(2)}px, ${swayY.toFixed(2)}px, 0)`;
    requestAnimationFrame(animateDrift);
  }

  buildPerimeter();
  animateDrift();
  window.addEventListener('resize', buildPerimeter);
})();
