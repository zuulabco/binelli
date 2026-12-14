/**
 * Binelli tek bir villadır ve bütün olarak kiralanır; odalar ayrı ayrı kiralanmaz.
 * Bu dosya yalnızca villadaki 5 odayı tanıtmak içindir.
 *
 * TODO(müşteri): oda adları, kısa açıklamalar ve yatak düzeni.
 *
 * Görsel eklemek için: fotoğrafı public/images/odalar/ altına koyun ve
 * images dizisine { src: "/images/odalar/oda-1-1.jpg", alt: "..." } yazın.
 * İlk görsel kapak olarak kullanılır. src verilmeyen görseller yer tutucu olarak çizilir.
 */
export type ImageCredit = { author: string; license: string; licenseUrl: string; source: string };
export type SiteImage = { src?: string; alt: string; tone?: Tone; credit?: ImageCredit };
export type Tone = "dawn" | "forest" | "snow" | "dusk" | "lake";

export type Room = {
  slug: string;
  name: string;
  summary?: string;
  beds?: string;
  images: SiteImage[];
};

const photo = (name: string, alt: string): SiteImage => ({ src: `/images/odalar/${name}.jpg`, alt });

/* TODO(müşteri): beşinci odanın fotoğrafı gelince listeye eklenecek. */
export const rooms: Room[] = [
  {
    slug: "oda-1",
    name: "1. Oda",
    summary: "Çatı katında, sisli orman duvar resmi, çift kişilik yatak ve oturma köşesi.",
    images: [
      photo("oda-1-1", "1. oda: sisli orman duvar resmi önünde çift kişilik yatak"),
      photo("oda-1-2", "1. oda: oturma köşesi ve ahşap çatı"),
    ],
  },
  {
    slug: "oda-2",
    name: "2. Oda",
    summary: "Mor tonlarda orman duvar resmi, balkon kapısı ve ahşap çatı.",
    images: [
      photo("oda-2-1", "2. oda: orman duvar resmi önünde çift kişilik yatak"),
      photo("oda-2-2", "2. oda: ahşap çatı altında yatak ve oturma köşesi"),
    ],
  },
  {
    slug: "oda-3",
    name: "3. Oda",
    summary: "Ahşap kaplı duvar, çift kişilik yatak ve odaya bağlı banyo.",
    images: [
      photo("oda-3-1", "3. oda: ahşap duvar önünde çift kişilik yatak ve banyo"),
    ],
  },
  {
    slug: "oda-4",
    name: "4. Oda",
    summary: "Ahşap kaplı duvar, geniş pencere ve odaya bağlı banyo.",
    images: [
      photo("oda-4-1", "4. oda: ahşap duvar önünde çift kişilik yatak"),
    ],
  },
];
