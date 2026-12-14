import { site } from "@/content/site";

export function whatsappLink(message = "Merhaba, Binelli Kartalkaya'da konaklama hakkında bilgi almak istiyorum.") {
  return `https://wa.me/${site.phone.wa}?text=${encodeURIComponent(message)}`;
}

export function villaInquiry() {
  return whatsappLink("Merhaba, villa için müsaitlik ve fiyat bilgisi almak istiyorum.\nGiriş tarihi: \nÇıkış tarihi: \nKişi sayısı: ");
}

export const telLink = `tel:${site.phone.e164}`;
