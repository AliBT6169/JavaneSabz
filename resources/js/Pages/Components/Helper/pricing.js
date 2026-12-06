export function totals(total, delivery, discount, vatPercentage) {
    const base = Math.max(0, Math.trunc(Number(total) || 0));
    const shipping = Math.max(0, Math.trunc(Number(delivery) || 0));
    const reduction = Math.min(base, Math.max(0, Math.trunc(Number(discount) || 0)));
    const VAT = Math.floor((base - reduction) * Number(vatPercentage) / 100);
    return {VAT, paying_amount: base - reduction + shipping + VAT};
}
