export const CONTACT = {
  whatsappNumber: "+972543962871",
  phoneDisplay: "054-396-2871",
  waBaseUrl: "https://wa.me/972543962871?text=",
} as const

export const DEFAULT_WHATSAPP_MESSAGE =
  "שלום ג׳ריקו, אשמח להתייעץ לגבי פרקט/ריצוף. מצרף תמונה של המקום."

export function getWhatsAppUrl(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `${CONTACT.waBaseUrl}${encodeURIComponent(message)}`
}