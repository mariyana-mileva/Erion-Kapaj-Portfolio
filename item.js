document.addEventListener('DOMContentLoaded', () => {
  const selectedItem = JSON.parse(localStorage.getItem('selectedItem') || 'null');
  if (!selectedItem) {
    window.location.href = 'index.html';
    return;
  }

  const img = document.getElementById('detail-img');
  const title = document.getElementById('detail-title');
  const date = document.getElementById('detail-date');
  const summary = document.getElementById('detail-summary');

  if (img) {
    img.src = selectedItem.path;
    img.alt = selectedItem.title || 'Artwork';
  }
  if (title) title.textContent = selectedItem.title || '';
  if (date) date.textContent = selectedItem.date ? String(selectedItem.date).slice(0, 4) : '';
  if (summary) summary.textContent = selectedItem.summary || '';

  if (selectedItem.title) {
    document.title = `Erion Kapaj — ${selectedItem.title}`;
  }
});
