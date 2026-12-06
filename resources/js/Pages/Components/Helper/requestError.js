export function errorMessage(error) {
    const data = error?.response?.data;
    const first = data?.errors && Object.values(data.errors).flat()[0];
    const message = first || data?.message || 'ارتباط با سرور برقرار نشد؛ دوباره تلاش کنید.';
    const id = error?.response?.headers?.['x-request-id'];
    return error?.response?.status >= 500 && id ? `${message} (پیگیری: ${id})` : message;
}
