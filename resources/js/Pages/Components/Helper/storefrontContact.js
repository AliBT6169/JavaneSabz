export function socialLinks(settings) {
    return [
        {icon: 'instagram', name: 'اینستاگرام', domain: 'https://www.instagram.com/', handle: settings.instagram?.trim().replace(/^@/, '')},
        {icon: 'telegram', name: 'تلگرام', domain: 'https://t.me/', handle: settings.telegram?.trim().replace(/^@/, '')},
        {icon: 'whatsapp', name: 'واتساپ', domain: 'https://wa.me/', handle: settings.whatsapp?.replace(/\D/g, '')},
    ].filter(item => item.handle).map(({icon, name, domain, handle}) => ({
        icon,
        name,
        href: domain + encodeURIComponent(handle),
    }));
}

export function mapSearchUrl(address) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
}
