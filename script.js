
(() => {
  const container = document.getElementById('container');
  const resizeBtn = document.getElementById('resizeBtn');
  const clearBtn = document.getElementById('clearBtn');

  let gridSize = 16;
  const MAX_SIZE = 100;

  function createGrid(n) {
    container.innerHTML = '';

    const containerRect = container.getBoundingClientRect();
    const totalWidth = containerRect.width;
    const totalHeight = containerRect.height;

    const cellSize = totalWidth / n;

    const fragment = document.createDocumentFragment();
    const total = n * n;
    for (let i = 0; i < total; i++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');

      cell.style.width = `${cellSize}px`;
      cell.style.height = `${cellSize}px`;

      cell.dataset.darkness = '0';
      cell.dataset.origRgb = '';

      cell.addEventListener('mouseenter', handlePaint);

      fragment.appendChild(cell);
    }

    container.appendChild(fragment);
  }

  function handlePaint(e) {
    const cell = e.currentTarget;

    let darkness = parseInt(cell.dataset.darkness, 10) || 0;

    if (!cell.dataset.origRgb) {
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);
      cell.dataset.origRgb = `${r},${g},${b}`;

      cell.style.backgroundColor = `rgb(${r},${g},${b})`;
      darkness = Math.min(10, darkness + 1);
      cell.dataset.darkness = String(darkness);
      return;
    }

    if (darkness < 10) {
      darkness = Math.min(10, darkness + 1);
      cell.dataset.darkness = String(darkness);
    } else {
      darkness = 10;
    }

    const [r0, g0, b0] = cell.dataset.origRgb.split(',').map(v => parseInt(v, 10));

    const factor = Math.max(0, 1 - (darkness * 0.1));

    const r = Math.round(r0 * factor);
    const g = Math.round(g0 * factor);
    const b = Math.round(b0 * factor);

    cell.style.backgroundColor = `rgb(${r},${g},${b})`;
  }

  function clearGridColors() {
    const cells = container.querySelectorAll('.cell');
    cells.forEach(cell => {
      cell.style.backgroundColor = '';
      cell.dataset.darkness = '0';
      cell.dataset.origRgb = '';
    });
  }

  function askAndResize() {
    let input = prompt(`Enter squares per side (1 - ${MAX_SIZE}). Current: ${gridSize}`, String(gridSize));
    if (input === null) return; // cancelled

    input = input.trim();
    const n = Number(input);
    if (!Number.isInteger(n) || n < 1 || n > MAX_SIZE) {
      alert(`Please enter an integer between 1 and ${MAX_SIZE}.`);
      return;
    }

    gridSize = n;
    createGrid(gridSize);
  }

  resizeBtn.addEventListener('click', askAndResize);
  clearBtn.addEventListener('click', clearGridColors);

  createGrid(gridSize);

  console.log(`Sketchpad initialized with ${gridSize} × ${gridSize} grid.`);
})();
