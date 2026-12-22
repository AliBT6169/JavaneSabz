const number = new Intl.NumberFormat("fa-IR");
const codeNumber = new Intl.NumberFormat("fa-IR", { useGrouping: false });
const dateNumber = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  timeZone: "Asia/Tehran",
  year: "numeric",
  month: "long",
  day: "numeric"
});
const count = (value) => number.format(value);
const money = (value) => value == null ? "—" : number.format(value) + " تومان";
const orderCode = (order) => codeNumber.format(order.code ?? order.id);
const reference = (value) => codeNumber.format(value);
const persianDate = (value) => value ? dateNumber.format(new Date(value)) : "—";
const fulfillmentLabels = {
  awaiting_payment: ["در انتظار پرداخت", "warning"],
  confirmed_payment: ["در انتظار تأیید", "neutral"],
  preparing: ["در حال آماده‌سازی", "neutral"],
  shipped: ["ارسال شده", "info"],
  delivered: ["تحویل شده", "success"],
  cancelled: ["لغو شده", "muted"],
  returned: ["مرجوع شده", "muted"]
};
const paymentLabels = {
  unpaid: ["پرداخت نشده", "muted"],
  pending: ["پرداخت نهایی نشده", "warning"],
  review: ["نیازمند بررسی", "warning"],
  paid: ["پرداخت شده", "success"],
  failed: ["پرداخت ناموفق", "danger"],
  expired: ["مهلت پرداخت پایان یافته", "muted"],
  refund_pending: ["در انتظار بازپرداخت", "warning"],
  refunded: ["بازپرداخت شده", "success"]
};
function transactionState(transaction) {
  if (transaction.resolution === "refunded") return "refunded";
  return { 0: "failed", 1: "pending", 2: "paid", 3: "review" }[transaction.status] ?? "review";
}
export {
  paymentLabels as a,
  count as c,
  fulfillmentLabels as f,
  money as m,
  orderCode as o,
  persianDate as p,
  reference as r,
  transactionState as t
};
