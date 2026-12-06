export const messages = [];
export function useToast() {
    const toast = message => messages.push(message);
    ['error', 'success', 'warning'].forEach(kind => { toast[kind] = message => messages.push(message); });
    return toast;
}
