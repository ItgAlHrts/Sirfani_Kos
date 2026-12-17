/** Formats a number as Indonesian Rupiah currency without decimals. */
export const money = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

/** Formats a Date using Indonesian long date style (e.g. "17 Desember 2026"). */
export const dateLabel = (date = new Date()) =>
  new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(date);

/** Formats a Date as a month-year billing period label in Indonesian. */
export const periodLabel = (date: Date) =>
  date.toLocaleDateString("id-ID", { month: "long", year: "numeric" });

/** Computes a relative Date offset by months and days from today. */
export const billDate = (offset: number, day: number) => {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth() + offset, today.getDate() + day);
};

/** Reads and trims a string field from FormData. */
export const field = (form: FormData, name: string) =>
  String(form.get(name) ?? "").trim();

/** Normalizes an Indonesian phone number into a wa.me link target. */
export const toWhatsAppUrl = (phone: string, text?: string) => {
  const digits = phone.replace(/\D/g, "");
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${normalized}${query}`;
};
