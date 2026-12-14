import type { Metadata } from "next";
import { site } from "@/content/site";

const defaultImage = { url: "/opengraph-image.jpg", alt: `${site.name}: ${site.slogan}` };

/**
 * Her sayfanın canonical ve paylaşım bilgileri. Next, alt sayfadaki openGraph nesnesini
 * üsttekiyle birleştirmeyip onun yerine koyduğu için alanların tamamı burada verilir.
 */
export function pageMeta({
  title,
  description,
  path,
  image = defaultImage,
  type = "website",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  type?: "website" | "article";
  absoluteTitle?: boolean;
}): Metadata {
  const full = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { type, locale: site.locale, siteName: site.name, url: path, title: full, description, images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}
