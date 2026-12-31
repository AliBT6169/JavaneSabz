export async function appendBlogDescription(formData, description) {
    const template = document.createElement('template');
    template.innerHTML = description;
    const uploads = new Map();

    for (const image of template.content.querySelectorAll('img[src]')) {
        const source = image.getAttribute('src');
        if (!/^(?:data:|blob:)/i.test(source)) continue;

        if (!uploads.has(source)) {
            const response = await fetch(source).catch(() => {
                throw new Error('یکی از تصاویر متن در دسترس نیست. آن را دوباره اضافه کنید.');
            });
            const file = await response.blob();
            if (!response.ok || !/^image\/(?:jpeg|png|gif|webp)$/i.test(file.type)) {
                throw new Error('نوع یکی از تصاویر متن قابل ذخیره نیست.');
            }
            if (file.size > 2 * 1024 * 1024) {
                throw new Error('حجم هر تصویر در متن باید حداکثر ۲ مگابایت باشد.');
            }
            const index = uploads.size;
            const extension = file.type.split('/')[1].toLowerCase();
            formData.append(`inline_images[${index}]`, file, `blog-image.${extension}`);
            uploads.set(source, `blog-inline-image:${index}`);
        }
        image.setAttribute('src', uploads.get(source));
    }

    formData.set('description', uploads.size ? template.innerHTML : description);
}
