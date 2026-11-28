export const YANITECH_CONTACT = {
  whatsappNumber: '6281291026524',
  whatsappDisplay: '+62 812-9102-6524',
  telegramUsername: 'yanitech_studio',
  email: 'yanitechs@gmail.com',
  location: 'Indonesia · Remote & Onsite',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${YANITECH_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildTelegramUrl(message?: string): string {
  if (!message) return `https://t.me/${YANITECH_CONTACT.telegramUsername}`;
  return `https://t.me/${YANITECH_CONTACT.telegramUsername}?text=${encodeURIComponent(message)}`;
}

export function formatIDR(amount: number): string {
  return 'Rp ' + amount.toLocaleString('id-ID');
}
