document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('home-grid');
  if (!grid) return;

  const tallIds = new Set([3, 4, 9, 10, 15]);

  fetch('homepage.json')
    .then((res) => res.json())
    .then((items) => {
      grid.innerHTML = '';
      items.forEach((item, index) => {
        const year = item.date ? String(item.date).slice(0, 4) : '';
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'tile';
        if (index === 0) button.classList.add('is-feature');
        if (tallIds.has(item.id)) button.classList.add('is-tall');
        button.addEventListener('click', () => openItem(item.id));

        button.innerHTML = `
          <div class="tile-media">
            <img src="${item.path}" alt="${escapeHtml(item.title || 'Artwork')}" loading="lazy">
            <div class="tile-overlay">View</div>
          </div>
          <div class="tile-meta">
            <strong>${escapeHtml(item.title || 'Artwork')}</strong>
            <span>${escapeHtml(year)}</span>
          </div>
        `;
        grid.appendChild(button);
      });
    })
    .catch((err) => {
      grid.innerHTML = '<p class="lead">Unable to load works.</p>';
      console.error(err);
    });
});

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
