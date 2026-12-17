/**
 * Shared gallery renderer for works + shop category pages.
 * Page should set: window.GALLERY = { json, rootId, mode: 'works'|'shop' }
 */
document.addEventListener('DOMContentLoaded', () => {
  const config = window.GALLERY;
  if (!config) return;

  const root = document.getElementById(config.rootId || 'gallery');
  const backSlot = document.getElementById('backSlot');
  if (!root) return;

  let originalClass = root.className;
  let cache = [];

  fetch(config.json)
    .then((res) => res.json())
    .then((data) => {
      cache = data;
      renderGrid(data);
    })
    .catch((err) => {
      root.innerHTML = '<p class="lead">Unable to load gallery.</p>';
      console.error(err);
    });

  function renderGrid(data) {
    root.className = originalClass || 'gallery-grid';
    root.innerHTML = '';
    if (backSlot) {
      backSlot.innerHTML = '';
      backSlot.hidden = true;
    }

    data.forEach((item, index) => {
      const year = item.date ? String(item.date).slice(0, 4) : '';
      const card = document.createElement('article');
      card.className = 'art-card';
      card.tabIndex = 0;
      card.innerHTML = `
        <div class="card-media">
          <img src="${item.path}" alt="${escapeHtml(item.title || 'Artwork')}" loading="lazy">
          <div class="tile-overlay">View</div>
        </div>
        <div class="meta">
          <strong>${escapeHtml(item.title || 'Artwork')}</strong>
          <span>${escapeHtml(year)}</span>
        </div>
      `;
      const open = () => showDetail(index);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
      root.appendChild(card);
    });
  }

  function showDetail(index) {
    const item = cache[index];
    if (!item) return;

    root.className = 'detail';
    const year = item.date ? String(item.date).slice(0, 4) : '';
    const action = item.buyLink
      ? `<a class="btn" href="${item.buyLink}" target="_blank" rel="noopener">Buy</a>`
      : `<a class="btn" href="contact.html">Contact to purchase</a>`;

    const price =
      config.mode === 'shop' && item.price
        ? `<p class="muted"><b>Price</b> ${escapeHtml(item.price)}</p>`
        : '';

    root.innerHTML = `
      <div class="detail-media">
        <img src="${item.path}" alt="${escapeHtml(item.title || 'Artwork')}">
      </div>
      <div class="detail-copy">
        <p class="eyebrow">${config.mode === 'shop' ? 'Shop' : 'Works'}</p>
        <h1>${escapeHtml(item.title || 'Artwork')}</h1>
        <p class="muted">${escapeHtml(year)}</p>
        ${price}
        <p>${escapeHtml(item.summary || '')}</p>
        <div class="detail-actions">${action}</div>
      </div>
    `;

    if (backSlot) {
      backSlot.hidden = false;
      backSlot.innerHTML = '';
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'btn btn-ghost';
      back.textContent = 'Back';
      back.addEventListener('click', () => renderGrid(cache));
      backSlot.appendChild(back);
    }
  }
});

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
