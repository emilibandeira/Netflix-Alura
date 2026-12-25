export function getYouTubeId(value) {
    if (!value) return null;

    try {
        const url = new URL(value);
        const host = url.hostname.replace(/^www\./, '').toLowerCase();

        if (host === 'youtu.be') {
            return url.pathname.split('/').filter(Boolean)[0] || null;
        }

        if (host === 'youtube.com' || host === 'm.youtube.com') {
            const videoId = url.searchParams.get('v');
            if (videoId) return videoId;

            const pathParts = url.pathname.split('/').filter(Boolean);
            if (['embed', 'shorts', 'live'].includes(pathParts[0])) {
                return pathParts[1] || null;
            }
        }
    } catch {
        return null;
    }

    return null;
}
