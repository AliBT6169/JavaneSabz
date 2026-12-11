export function updateStorefrontHead(seo) {
    const tags = document.createDocumentFragment();

    function append(tag, attributes, content) {
        const element = document.createElement(tag);
        element.setAttribute('data-storefront-seo', '');
        for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
        if (content) element.textContent = content;
        tags.append(element);
    }

    for (const [name, content] of Object.entries(seo?.meta ?? {robots: 'noindex, follow'})) {
        append('meta', {name, content});
    }
    for (const [property, content] of Object.entries(seo?.openGraph ?? {})) {
        append('meta', {property, content});
    }
    if (seo?.canonical) append('link', {rel: 'canonical', href: seo.canonical});
    if (seo?.schema) append('script', {type: 'application/ld+json'}, JSON.stringify(seo.schema));

    document.head.querySelectorAll('[data-storefront-seo]').forEach(element => element.remove());
    document.head.append(tags);
}
