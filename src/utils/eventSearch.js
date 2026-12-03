function stripHtml(value) {
    if (typeof value !== 'string') return '';
    return value.replace(/<[^>]*>/g, ' ');
}

export function normalizeText(value) {
    return stripHtml(value)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

function collectSectionStrings(section, parts) {
    if (!section || typeof section !== 'object') return;
    if (section.title) parts.push(section.title);
    if (section.subtitle) parts.push(section.subtitle);
    if (section.author) parts.push(section.author);

    if (typeof section.content === 'string') {
        parts.push(section.content);
    } else if (Array.isArray(section.content)) {
        for (const item of section.content) {
            if (typeof item === 'string') parts.push(item);
        }
    }

    if (Array.isArray(section.items)) {
        for (const item of section.items) {
            if (typeof item === 'string') {
                parts.push(item);
            } else if (item && typeof item === 'object') {
                if (item.label) parts.push(item.label);
                if (item.value) parts.push(item.value);
            }
        }
    }

    for (const listKey of ['list', 'orderedList']) {
        if (Array.isArray(section[listKey])) {
            for (const entry of section[listKey]) {
                if (typeof entry === 'string') parts.push(entry);
            }
        }
    }

    if (Array.isArray(section.nestedList)) {
        for (const group of section.nestedList) {
            if (typeof group === 'string') {
                parts.push(group);
            } else if (group && typeof group === 'object') {
                if (group.title) parts.push(group.title);
                if (Array.isArray(group.items)) {
                    for (const sub of group.items) {
                        if (typeof sub === 'string') parts.push(sub);
                    }
                }
            }
        }
    }

    if (section.image) {
        if (section.image.alt) parts.push(section.image.alt);
        if (section.image.caption) parts.push(section.image.caption);
    }

    if (Array.isArray(section.images)) {
        for (const img of section.images) {
            if (img?.alt) parts.push(img.alt);
            if (img?.caption) parts.push(img.caption);
        }
    }
}

export function getEventSearchText(event) {
    const parts = [event.date, event.title, event.subtitle, event.quote];
    for (const section of event.sections || []) {
        collectSectionStrings(section, parts);
    }
    return normalizeText(parts.filter(Boolean).join(' '));
}

export function filterEvents(events, query) {
    const trimmed = normalizeText(query || '').trim();
    const indexed = events.map((event, index) => ({ event, index }));
    if (!trimmed) return indexed;

    const terms = trimmed.split(/\s+/).filter(Boolean);
    return indexed.filter(({ event }) => {
        const haystack = getEventSearchText(event);
        return terms.every((term) => haystack.includes(term));
    });
}
