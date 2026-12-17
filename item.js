document.addEventListener('DOMContentLoaded', () => {
    const selectedItem = JSON.parse(localStorage.getItem('selectedItem'));
    if (!selectedItem) {
        window.location.href = 'index.html';
        return;
    }

    const imageElement = document.getElementById('single-img');
    imageElement.src = selectedItem.path;
    imageElement.alt = selectedItem.title || 'Artwork';

    document.getElementById('title').textContent = selectedItem.title || '';
    document.getElementById('date').textContent = selectedItem.date || '';
    document.getElementById('description').textContent = selectedItem.summary || '';

    document.title = selectedItem.title
        ? `Erion Kapaj — ${selectedItem.title}`
        : 'Erion Kapaj — Artwork';
});
