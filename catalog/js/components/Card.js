import { getYouTubeId } from '../utils.js';

const LIST_STORAGE_KEY = 'netflix-alura-minha-lista';
const LIKES_STORAGE_KEY = 'netflix-alura-curtidos';

function readStoredSet(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key) || '[]');
        return new Set(Array.isArray(value) ? value.filter((item) => typeof item === 'string') : []);
    } catch {
        return new Set();
    }
}

function writeStoredSet(key, values) {
    try {
        localStorage.setItem(key, JSON.stringify([...values]));
    } catch {
        // O cartão continua utilizável mesmo quando o navegador bloqueia o armazenamento local.
    }
}

function createIconButton(action, label, iconName, pressed = null) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `btn-icon${action === 'play' ? ' btn-play-icon' : ''}`;
    button.dataset.action = action;
    button.setAttribute('aria-label', label);
    button.title = label;

    if (pressed !== null) button.setAttribute('aria-pressed', String(pressed));

    const icon = document.createElement('i');
    icon.className = `fas ${iconName}`;
    icon.setAttribute('aria-hidden', 'true');
    button.appendChild(icon);
    return button;
}

function updateToggleButton(button, isActive, activeLabel, inactiveLabel, activeIcon, inactiveIcon) {
    button.setAttribute('aria-pressed', String(isActive));
    button.setAttribute('aria-label', isActive ? activeLabel : inactiveLabel);
    button.title = isActive ? activeLabel : inactiveLabel;
    button.querySelector('i').className = `fas ${isActive ? activeIcon : inactiveIcon}`;
}

export function createCard(item, itemKey, itemLabel) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.tabIndex = 0;
    card.setAttribute('aria-label', itemLabel);

    if (item.progress) card.classList.add('has-progress');

    const img = document.createElement('img');
    img.src = item.img;
    img.alt = `Cartaz ilustrativo — ${itemLabel}`;
    img.loading = 'lazy';
    img.decoding = 'async';

    const iframe = document.createElement('iframe');
    iframe.title = `Prévia de vídeo — ${itemLabel}`;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';

    const videoId = getYouTubeId(item.youtube);
    const details = document.createElement('div');
    details.className = 'card-details';

    const buttonRow = document.createElement('div');
    buttonRow.className = 'details-buttons';

    const leftButtons = document.createElement('div');
    leftButtons.className = 'left-buttons';

    const savedItems = readStoredSet(LIST_STORAGE_KEY);
    const likedItems = readStoredSet(LIKES_STORAGE_KEY);
    const isSaved = savedItems.has(itemKey);
    const isLiked = likedItems.has(itemKey);

    const playButton = createIconButton('play', `Abrir trailer de ${itemLabel} no YouTube`, 'fa-play');
    const listButton = createIconButton(
        'list',
        isSaved ? `Remover ${itemLabel} da Minha lista` : `Adicionar ${itemLabel} à Minha lista`,
        isSaved ? 'fa-check' : 'fa-plus',
        isSaved,
    );
    const likeButton = createIconButton(
        'like',
        isLiked ? `Desmarcar gostei de ${itemLabel}` : `Marcar ${itemLabel} como gostei`,
        'fa-thumbs-up',
        isLiked,
    );

    leftButtons.append(playButton, listButton, likeButton);

    const rightButtons = document.createElement('div');
    rightButtons.className = 'right-buttons';
    const descriptionId = `card-note-${itemKey}`;
    const detailsButton = createIconButton('details', `Mostrar informações sobre ${itemLabel}`, 'fa-chevron-down');
    detailsButton.setAttribute('aria-expanded', 'false');
    detailsButton.setAttribute('aria-controls', descriptionId);
    rightButtons.appendChild(detailsButton);

    buttonRow.append(leftButtons, rightButtons);

    const detailsInfo = document.createElement('div');
    detailsInfo.className = 'details-info';
    detailsInfo.textContent = 'Conteúdo demonstrativo';

    const detailsTags = document.createElement('div');
    detailsTags.className = 'details-tags';
    const sourceLabel = document.createElement('span');
    sourceLabel.textContent = 'Trailer externo no YouTube';
    detailsTags.appendChild(sourceLabel);

    const description = document.createElement('p');
    description.className = 'card-description';
    description.id = descriptionId;
    description.textContent = 'Cartaz e trailer são referências de demonstração; este projeto não reproduz nem hospeda vídeos.';
    description.hidden = true;

    details.append(buttonRow, detailsInfo, detailsTags, description);
    card.append(iframe, img, details);

    if (item.progress) {
        const progressContainer = document.createElement('div');
        progressContainer.className = 'progress-bar-container';
        progressContainer.setAttribute('aria-label', `Progresso ilustrativo: ${item.progress}%`);

        const progressValue = document.createElement('div');
        progressValue.className = 'progress-value';
        progressValue.style.width = `${item.progress}%`;
        progressContainer.appendChild(progressValue);
        card.appendChild(progressContainer);
    }

    playButton.addEventListener('click', () => {
        if (!videoId) return;
        const trailerUrl = new URL('https://www.youtube.com/watch');
        trailerUrl.searchParams.set('v', videoId);
        window.open(trailerUrl.href, '_blank', 'noopener,noreferrer');
    });

    listButton.addEventListener('click', () => {
        const values = readStoredSet(LIST_STORAGE_KEY);
        const nextState = !values.has(itemKey);
        if (nextState) values.add(itemKey);
        else values.delete(itemKey);
        writeStoredSet(LIST_STORAGE_KEY, values);
        updateToggleButton(
            listButton,
            nextState,
            `Remover ${itemLabel} da Minha lista`,
            `Adicionar ${itemLabel} à Minha lista`,
            'fa-check',
            'fa-plus',
        );
        window.dispatchEvent(new Event('netflix-alura:list-change'));
    });

    likeButton.addEventListener('click', () => {
        const values = readStoredSet(LIKES_STORAGE_KEY);
        const nextState = !values.has(itemKey);
        if (nextState) values.add(itemKey);
        else values.delete(itemKey);
        writeStoredSet(LIKES_STORAGE_KEY, values);
        updateToggleButton(
            likeButton,
            nextState,
            `Desmarcar gostei de ${itemLabel}`,
            `Marcar ${itemLabel} como gostei`,
            'fa-thumbs-up',
            'fa-thumbs-up',
        );
    });

    detailsButton.addEventListener('click', () => {
        const isExpanded = detailsButton.getAttribute('aria-expanded') === 'true';
        detailsButton.setAttribute('aria-expanded', String(!isExpanded));
        detailsButton.setAttribute('aria-label', isExpanded
            ? `Mostrar informações sobre ${itemLabel}`
            : `Ocultar informações sobre ${itemLabel}`);
        detailsButton.title = isExpanded
            ? `Mostrar informações sobre ${itemLabel}`
            : `Ocultar informações sobre ${itemLabel}`;
        description.hidden = isExpanded;
        card.classList.toggle('details-open', !isExpanded);
    });

    card.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            description.hidden = true;
            detailsButton.setAttribute('aria-expanded', 'false');
            detailsButton.setAttribute('aria-label', `Mostrar informações sobre ${itemLabel}`);
            detailsButton.title = `Mostrar informações sobre ${itemLabel}`;
            card.classList.remove('details-open');
        }
    });

    let previewTimeout;
    card.addEventListener('mouseenter', () => {
        if (!videoId) return;
        previewTimeout = window.setTimeout(() => {
            const previewUrl = new URL(`https://www.youtube.com/embed/${encodeURIComponent(videoId)}`);
            previewUrl.searchParams.set('autoplay', '1');
            previewUrl.searchParams.set('mute', '1');
            previewUrl.searchParams.set('controls', '0');
            previewUrl.searchParams.set('modestbranding', '1');
            previewUrl.searchParams.set('loop', '1');
            previewUrl.searchParams.set('playlist', videoId);
            iframe.src = previewUrl.href;
            iframe.classList.add('playing');
            img.classList.add('playing-video');
        }, 600);
    });

    card.addEventListener('mouseleave', () => {
        window.clearTimeout(previewTimeout);
        iframe.classList.remove('playing');
        img.classList.remove('playing-video');
        iframe.removeAttribute('src');
    });

    return card;
}
