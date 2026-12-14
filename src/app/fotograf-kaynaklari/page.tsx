import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageIntro } from "@/components/PageIntro";
import { places } from "@/content/places";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Fotoğraf kaynakları",
    description: "Bolu gezi rehberinde kullanılan açık lisanslı fotoğrafların sahipleri, lisans türleri ve Wikimedia Commons kaynak bağlantıları.",
    path: "/fotograf-kaynaklari",
  }),
  // Yalnızca lisans bilgisi: arama sonuçlarında yer alması gerekmiyor.
  robots: { index: false, follow: true },
};

export default function CreditsPage() {
  const items = places.flatMap((p) => p.images.flatMap((i) => (i.credit ? [{ place: p.name, alt: i.alt, credit: i.credit }] : [])));

  return (
    <>
      <PageIntro
        title="Fotoğraf kaynakları"
        lede="Bolu rehberindeki açık lisanslı fotoğraflar. Görseller web için kırpılmış, boyutlandırılmış ya da renkleri düzenlenmiş olabilir."
        crumbs={[{ name: "Fotoğraf kaynakları", path: "/fotograf-kaynaklari" }]}
      />
      <ul className="container-x pb-28 md:pb-40">
        {items.map(({ place, alt, credit }) => (
          <li key={alt} className="border-b border-mist py-5">
            <p>
              {place}: {alt}
            </p>
            <p className="mt-1 text-[0.9rem] text-stone">
              <a href={credit.source} target="_blank" rel="noopener noreferrer" className="underline">
                {credit.author}
              </a>
              {", "}
              <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">
                {credit.license}
              </a>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
