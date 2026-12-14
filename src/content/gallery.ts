import type { SiteImage } from "./rooms";

/** "wide" işaretli görseller mozaikte iki sütun kaplar. Yalnızca yatay fotoğraf kullanılır. */
export type GalleryImage = SiteImage & { wide?: boolean };

const g = (path: string, alt: string, shape?: "wide"): GalleryImage => ({
  src: `/images/${path}.jpg`,
  alt,
  ...(shape ? { [shape]: true } : {}),
});

/* İlk beş görsel ana sayfadaki önizlemede de kullanılır. */
export const gallery: GalleryImage[] = [
  g("villa/havadan-gunduz", "Villa ve çevresinin havadan görünümü", "wide"),
  g("villa/havadan-gece", "Işıklandırılmış villanın havadan gece görünümü"),
  g("salon/kis-bahcesi", "Kış bahçesinde soba başı oturma köşesi"),
  g("villa/gece-isiklar", "Ampullerle aydınlatılan bahçe"),
  g("salon/gece-salon", "Akşam saatinde salon ve soba"),
  g("villa/tabela-gunduz", "Binelli tabelalı dış cephe", "wide"),
  g("salon/somine", "Tuğla şömineli salon"),
  g("odalar/oda-1-1", "Sisli orman duvar resimli yatak odası"),
  g("villa/drone-gece", "Gece villa ve bahçe, yukarıdan"),
  g("salon/yemek", "Cam kenarında yemek masaları"),
  g("odalar/oda-3-1", "Ahşap duvarlı yatak odası"),
  g("villa/bahce", "Geniş çim bahçe"),
  g("salon/gece-somine", "Akşam şömine ve yemek masaları"),
  g("villa/gece-cephe", "Gece taş cephe"),
  g("villa/on-gece", "Bahçe ışıkları altında villa", "wide"),
];
