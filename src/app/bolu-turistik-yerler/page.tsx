import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { places } from "@/content/places";
import { JsonLd, abs } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { RevealImage } from "@/components/Reveal";

export const metadata: Metadata = pageMeta({
  title: "Bolu'da Gezilecek Yerler: Göller, Yaylalar, İlçeler",
  description:
    "Bolu gezi rehberi: Kartalkaya, Gölcük, Abant, Yedigöller, Mudurnu, Göynük, Mengen, Sülüklü Göl, Seben Kaya Evleri ve Bolu Dağı.",
  path: "/bolu-turistik-yerler",
  absoluteTitle: true,
});

export default function PlacesHub() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: places.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: abs(`/bolu-turistik-yerler/${p.slug}`) })),
        }}
      />
      <PageIntro
        title="Bolu'da gezilecek yerler"
        lede="Bolu, İstanbul ile Ankara arasında ormanların, göllerin ve dağların şehri. Göllerden tarihi ilçelere, villamızdan çıkıp gidebileceğiniz on yeri anlattık."
        crumbs={[{ name: "Bolu'da Gezilecek Yerler", path: "/bolu-turistik-yerler" }]}
      />

      <div className="container-x grid gap-x-8 gap-y-20 pb-28 md:grid-cols-2 md:pb-40">
        {places.map((p, i) => (
          <article key={p.slug} className={i % 2 ? "md:mt-32" : ""}>
            <Link href={`/bolu-turistik-yerler/${p.slug}`} className="group block">
              <RevealImage className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                <Photo image={p.images[0]} sizes="(min-width: 768px) 45vw, 100vw" priority={i === 0} />
              </RevealImage>
              <h2 className="mt-6 text-4xl transition-colors duration-300 group-hover:text-moss md:text-5xl">{p.name}</h2>
            </Link>
            <p className="mt-3 max-w-lg text-lg text-stone">{p.lede}</p>
            <p className="mt-4 max-w-lg text-[0.95rem]">
              <span className="text-stone">Ne zaman: </span>
              {p.season}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
