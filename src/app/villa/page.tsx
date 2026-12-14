import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { rooms } from "@/content/rooms";
import { site } from "@/content/site";
import { commonAreas, villaPhotos } from "@/content/villa";
import { PageIntro } from "@/components/PageIntro";
import { LightboxGroup, LightboxTrigger } from "@/components/Lightbox";
import { RevealImage } from "@/components/Reveal";
import { whatsappLink, villaInquiry } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = pageMeta({
  title: "Kartalkaya'da 5 Odalı Kiralık Villa",
  description:
    "Kartalkaya yolunda 5 odalı, bahçeli kiralık villa. Odalar ayrı ayrı değil, villa bütün olarak kiralanır. Fotoğrafları inceleyin, WhatsApp'tan yazın.",
  path: "/villa",
});

/* Görüntüleyicide sayfadaki sırayla gezilir. */
const viewerImages = [villaPhotos.day, ...rooms.flatMap((r) => r.images), ...commonAreas].filter(
  (img, i, all) => all.findIndex((o) => o.src === img.src) === i,
);

export default function VillaPage() {
  return (
    <LightboxGroup images={viewerImages}>
      <PageIntro
        title="Kartalkaya yolunda villamız"
        lede="Beş odalı villamız bütün olarak kiralanır. Kaldığınız süre boyunca evin tamamı size ve beraber geldiklerinize ait."
        crumbs={[{ name: "Villamız", path: "/villa" }]}
      />

      <div className="container-x">
        <RevealImage className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] md:aspect-[21/9]">
          <LightboxTrigger image={villaPhotos.day} sizes="(min-width: 1248px) 78rem, 100vw" priority />
        </RevealImage>

        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-mist py-8 md:py-10">
          <p className="font-display text-2xl md:text-3xl">
            5 oda, tek villa. Giriş {site.checkIn}, çıkış {site.checkOut}.
          </p>
          <a href={villaInquiry()} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            <WhatsAppIcon />
            Villa için müsaitlik sorun
          </a>
        </div>
      </div>

      <section aria-labelledby="odalarimiz" className="container-x py-20 md:py-28">
        <h2 id="odalarimiz" className="text-[2.4rem] sm:text-5xl lg:text-6xl">
          Odalarımız
        </h2>
        <div className="mt-12 space-y-16 md:space-y-24">
          {rooms.map((room) => {
            const [main, ...rest] = room.images;
            return (
              <article key={room.slug} id={room.slug} aria-labelledby={`${room.slug}-baslik`}>
                <div className="mb-5">
                  <h3 id={`${room.slug}-baslik`} className="text-3xl md:text-4xl">
                    {room.name}
                  </h3>
                  {room.summary && <p className="mt-2 max-w-2xl text-lg text-stone">{room.summary}</p>}
                  {room.beds && <p className="mt-1 text-stone">{room.beds}</p>}
                </div>
                {/* Üç fotoğrafta bir büyük + iki küçük; daha azında eşit genişlik */}
                <div className={`grid gap-3 md:gap-4 ${rest.length === 2 ? "grid-cols-2 md:grid-cols-3 md:grid-rows-2" : rest.length === 1 ? "md:grid-cols-2" : ""}`}>
                  <RevealImage
                    className={`relative overflow-hidden rounded-[1.25rem] ${
                      rest.length === 2 ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-[16/11]" : "aspect-[16/10]"
                    } ${rest.length === 0 ? "md:aspect-[16/9]" : ""}`}
                  >
                    <LightboxTrigger image={main} sizes={rest.length === 0 ? "(min-width: 1248px) 78rem, 100vw" : "(min-width: 768px) 66vw, 100vw"} />
                  </RevealImage>
                  {rest.map((img) => (
                    <div
                      key={img.alt}
                      className={`relative overflow-hidden rounded-[1.25rem] ${rest.length === 2 ? "aspect-[4/3] md:aspect-auto" : "aspect-[16/10]"}`}
                    >
                      <LightboxTrigger image={img} sizes="(min-width: 768px) 50vw, 100vw" label={false} />
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="salon" aria-labelledby="salon-baslik" className="container-x pb-20 md:pb-28">
        <h2 id="salon-baslik" className="text-[2.4rem] sm:text-5xl lg:text-6xl">
          Salon ve bahçe
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-stone">Şömine, soba başı oturma köşesi, uzun yemek masaları ve ışıklandırılmış geniş bahçe.</p>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {commonAreas.map((img) => (
            <li key={img.alt} className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
              <LightboxTrigger image={img} sizes="(min-width: 768px) 33vw, 50vw" />
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-mist bg-paper py-20 text-center md:py-28">
        <div className="container-x">
          <p className="mx-auto max-w-3xl font-display text-[2rem] leading-tight sm:text-5xl">Tarihlerinizi yazın, villayı size ayıralım.</p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-8">
            <WhatsAppIcon />
            WhatsApp&apos;tan yazın
          </a>
        </div>
      </section>
    </LightboxGroup>
  );
}
