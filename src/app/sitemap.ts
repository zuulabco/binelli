import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { places } from "@/content/places";
import { gallery } from "@/content/gallery";
import { rooms } from "@/content/rooms";
import { villaPhotos } from "@/content/villa";

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number, images: string[] = []) => ({
    url: `${site.url}${path}`,
    priority,
    ...(images.length ? { images: images.map((src) => `${site.url}${src}`) } : {}),
  });
  const srcs = (list: { src?: string }[]) => list.flatMap((i) => (i.src ? [i.src] : []));

  return [
    entry("/", 1, [villaPhotos.night.src!]),
    entry("/villa", 0.9, srcs([villaPhotos.day, ...rooms.flatMap((r) => r.images)])),
    entry("/bolu-turistik-yerler", 0.8),
    ...places.map((p) => entry(`/bolu-turistik-yerler/${p.slug}`, 0.7, srcs(p.images))),
    entry("/galeri", 0.6, srcs(gallery)),
    entry("/hakkimizda", 0.5),
    entry("/iletisim", 0.6),
  ];
}
