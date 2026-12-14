import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPlace, places } from "@/content/places";
import { site } from "@/content/site";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { RevealImage } from "@/components/Reveal";
import { JsonLd, abs } from "@/components/JsonLd";
import { whatsappLink } from "@/lib/whatsapp";
import { pageMeta } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return places.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/bolu-turistik-yerler/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) return {};
  const cover = place.images[0];
  return {
    ...pageMeta({
      title: place.metaTitle,
      description: place.metaDescription,
      path: `/bolu-turistik-yerler/${place.slug}`,
      image: cover.src ? { url: cover.src, alt: cover.alt } : undefined,
      type: "article",
      absoluteTitle: true,
    }),
    keywords: place.keywords,
  };
}

export default async function PlacePage({ params }: PageProps<"/bolu-turistik-yerler/[slug]">) {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) notFound();
  // Listede bu yerden sonra gelen üç yer (sona gelince başa döner).
  const at = places.findIndex((p) => p.slug === place.slug);
  const others = [1, 2, 3].map((n) => places[(at + n) % places.length]);
  const [first, second] = place.images;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          name: place.name,
          description: place.lede,
          url: abs(`/bolu-turistik-yerler/${place.slug}`),
          image: place.images.flatMap((i) => (i.src ? [abs(i.src)] : [])),
          address: { "@type": "PostalAddress", addressRegion: "Bolu", addressCountry: "TR" },
          isAccessibleForFree: true,
        }}
      />
      <PageIntro
        title={place.name}
        lede={place.lede}
        crumbs={[
          { name: "Bolu'da Gezilecek Yerler", path: "/bolu-turistik-yerler" },
          { name: place.name, path: `/bolu-turistik-yerler/${place.slug}` },
        ]}
      />

      <div className="container-x">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] md:aspect-[21/9]">
          <Photo image={first} sizes="(min-width: 1248px) 78rem, 100vw" priority />
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-mist py-8 md:grid-cols-4 md:py-10">
          {place.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-[0.9rem] text-stone">{f.label}</dt>
              <dd className="mt-1 font-display text-xl md:text-2xl">{f.value}</dd>
            </div>
          ))}
          {place.fromHotel && (
            <div>
              <dt className="text-[0.9rem] text-stone">Villadan</dt>
              <dd className="mt-1 font-display text-xl md:text-2xl">{place.fromHotel}</dd>
            </div>
          )}
        </dl>
      </div>

      <article className="container-x grid gap-14 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-7">
          {place.sections.map((s, i) => (
            <section key={s.heading} className={i ? "mt-14" : ""}>
              <h2 className="text-3xl md:text-[2.6rem]">{s.heading}</h2>
              <div className="prose-body mt-5 text-lg">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {i === 0 && second && (
                <RevealImage className="relative mt-12 aspect-[3/2] overflow-hidden rounded-[1.25rem]">
                  <Photo image={second} sizes="(min-width: 768px) 55vw, 100vw" />
                </RevealImage>
              )}
            </section>
          ))}
        </div>

        <aside className="md:col-span-4 md:col-start-9">
          <div className="md:sticky md:top-28">
            <h2 className="font-display text-2xl">Gitmeden önce</h2>
            <ul className="mt-4 border-t border-mist">
              {place.tips.map((t) => (
                <li key={t} className="border-b border-mist py-4 text-[0.98rem]">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-[1.25rem] bg-fir p-7 text-snow">
              <p className="font-display text-2xl leading-snug">{place.name} gezinizde Binelli&apos;de kalın.</p>
              <p className="mt-3 text-snow/75">{site.slogan.charAt(0).toUpperCase() + site.slogan.slice(1)}. Yol durumu ve rota için de bize yazabilirsiniz.</p>
              <a
                href={whatsappLink(`Merhaba, ${place.name} gezisi için konaklama bilgisi almak istiyorum.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light mt-6 w-full"
              >
                <WhatsAppIcon />
                WhatsApp&apos;tan yazın
              </a>
              <Link href="/villa" className="mt-3 flex min-h-11 items-center justify-center text-snow/80 hover:text-snow">
                Villayı inceleyin
              </Link>
            </div>
          </div>
        </aside>
      </article>

      {place.images.some((i) => i.credit) && (
        <p className="container-x pb-10 text-[0.8rem] text-stone">
          Fotoğraflar (web için düzenlendi):{" "}
          {place.images.map(
            (i, n) =>
              i.credit && (
                <span key={i.alt}>
                  {n > 0 && ", "}
                  <a href={i.credit.source} target="_blank" rel="noopener noreferrer" className="underline">
                    {i.credit.author}
                  </a>{" "}
                  (
                  <a href={i.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    {i.credit.license}
                  </a>
                  )
                </span>
              ),
          )}
        </p>
      )}

      <section aria-labelledby="diger-yerler" className="border-t border-mist bg-paper py-20 md:py-28">
        <div className="container-x">
          <h2 id="diger-yerler" className="text-3xl md:text-5xl">
            Bolu&apos;da başka nereye gidilir
          </h2>
          <ul className="mt-10 grid gap-10 sm:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/bolu-turistik-yerler/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1rem]">
                    <Photo image={p.images[0]} sizes="(min-width: 640px) 30vw, 100vw" label={false} />
                  </div>
                  <h3 className="mt-4 text-2xl group-hover:text-moss md:text-3xl">{p.name}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
