import type { SiteImage } from "./rooms";

const img = (path: string, alt: string): SiteImage => ({ src: `/images/${path}.jpg`, alt });

/** Villanın oda dışındaki alanları. */
export const villaPhotos = {
  night: img("villa/gece-bahce", "Binelli villasının ışıklandırılmış bahçeden gece görünümü"),
  entrance: img("villa/tabela-gunduz", "Binelli tabelalı villanın dış cephesi"),
  day: img("villa/gunduz-bahce", "Villa ve çim bahçe, gün batımında"),
  aerial: img("villa/havadan-bahce", "Villa ve bahçesinin havadan görünümü"),
  evening: img("villa/gece-cephe", "Gece ışıklandırılmış villa girişi"),
};

export const commonAreas: SiteImage[] = [
  img("salon/kis-bahcesi", "Kış bahçesinde soba başı oturma köşesi"),
  img("salon/somine", "Tuğla şömineli salon"),
  img("salon/yemek", "Cam kenarında uzun yemek masaları"),
  img("salon/gece-salon", "Akşam saatinde salon ve soba"),
  img("villa/bahce", "Geniş çim bahçe"),
  img("villa/gece-bahce", "Işıklandırılmış bahçe"),
];
