import { createCard } from './Card.js';

export function slugifyCategory(value) {
    return value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

export function createCarousel(category) {
    const section = document.createElement('div');
    section.className = 'slider-section';
    section.id = category.id || slugifyCategory(category.title);

    const header = document.createElement('div');
    header.className = 'slider-header';

    const title = document.createElement('h2');
    title.className = 'slider-title';
    title.textContent = category.title;

    const indicators = document.createElement('div');
    indicators.className = 'slider-indicators';
    indicators.setAttribute('aria-hidden', 'true');

    header.append(title, indicators);
    section.appendChild(header);

    const row = document.createElement('div');
    row.className = 'movie-row';
    row.setAttribute('role', 'list');

    category.items.forEach((item, index) => {
        const itemKey = item.cardKey || `${section.id}-${index + 1}`;
        const itemLabel = item.cardLabel || `${category.title}, item ${index + 1}`;
        const card = createCard(item, itemKey, itemLabel);
        card.setAttribute('role', 'listitem');
        row.appendChild(card);
    });

    section.appendChild(row);
    return section;
}
