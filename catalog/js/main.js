import { categories } from './data.js';
import { createCarousel, slugifyCategory } from './components/Carousel.js';

const LIST_STORAGE_KEY = 'netflix-alura-minha-lista';

function readSavedItems() {
    try {
        const savedItems = JSON.parse(localStorage.getItem(LIST_STORAGE_KEY) || '[]');
        return new Set(Array.isArray(savedItems) ? savedItems.filter((item) => typeof item === 'string') : []);
    } catch {
        return new Set();
    }
}

function createEmptyListSection() {
    const section = document.createElement('section');
    section.className = 'slider-section empty-list-section';
    section.id = 'minha-lista';
    section.setAttribute('aria-live', 'polite');

    const title = document.createElement('h2');
    title.className = 'slider-title';
    title.textContent = 'Minha lista';

    const message = document.createElement('p');
    message.className = 'empty-list-message';
    message.textContent = 'Use o botão + em um cartão para salvar um título aqui.';

    section.append(title, message);
    return section;
}

document.addEventListener('DOMContentLoaded', () => {
    const profileName = localStorage.getItem('perfilAtivoNome');
    const profileImage = localStorage.getItem('perfilAtivoImagem');
    const profileLink = document.querySelector('.kids-link');
    const profileIcon = document.querySelector('.profile-icon');

    if (profileName && profileLink) profileLink.textContent = profileName;
    if (profileImage && profileIcon) profileIcon.src = profileImage;

    const container = document.getElementById('main-content');
    if (!container) return;

    const savedCards = categories.flatMap((category) => {
        const categoryId = slugifyCategory(category.title);
        return category.items.map((item, index) => ({
            ...item,
            cardKey: `${categoryId}-${index + 1}`,
            cardLabel: `${category.title}, item ${index + 1}`,
        }));
    });

    categories.forEach((category) => {
        container.appendChild(createCarousel(category));
    });

    const renderMyList = () => {
        const existingSection = document.getElementById('minha-lista');
        existingSection?.remove();

        const savedKeys = readSavedItems();
        const items = savedCards.filter((item) => savedKeys.has(item.cardKey));
        const section = items.length
            ? createCarousel({ title: 'Minha lista', id: 'minha-lista', items })
            : createEmptyListSection();

        container.prepend(section);
    };

    renderMyList();
    window.addEventListener('netflix-alura:list-change', renderMyList);
    window.addEventListener('storage', renderMyList);
});
