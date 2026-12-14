import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { JsonLd, websiteLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { RoomMosaic } from "@/components/RoomMosaic";
import { Photo } from "@/components/Photo";
import { RevealImage } from "@/components/Reveal";
import { Faq } from "@/components/Faq";
import { places } from "@/content/places";
import { gallery } from "@/content/gallery";
import { villaPhotos } from "@/content/villa";

export const metadata: Metadata = pageMeta({
  title: `${site.name} | Kartalkaya'da Kiralık Villa, Bolu`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <JsonLd data={websiteLd} />
      <Hero />

      {/* Odalar: ziyaretçinin ilk görmesi gereken şey */}
      <section id="odalar" aria-labelledby="odalar-baslik" className="container-x pt-20 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 id="odalar-baslik" className="text-[2.4rem] sm:text-5xl lg:text-6xl">
              Odalarımız
            </h2>
            <p className="mt-4 text-lg text-stone">
              Villamızda beş oda var. Odalar tek tek değil, villa bütün olarak kiralanır. Fiyat ve müsaitlik için WhatsApp&apos;tan yazmanız
              yeterli.
            </p>
          </div>
          <Link href="/villa" className="link-draw pb-1 text-[0.95rem]">
            Villayı inceleyin
          </Link>
        </div>
        <div className="mt-10">
          <RoomMosaic />
        </div>
      </section>

      {/* Konum */}
      <section aria-labelledby="konum-baslik" className="container-x grid items-center gap-12 py-24 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="konum-baslik" className="text-[2.4rem] sm:text-5xl lg:text-6xl">
            Şehrin gürültüsünden yukarıda, pistlerin yolu üzerinde
          </h2>
          <div className="prose-body mt-8 text-lg text-stone">
            <p>
              Binelli, Bolu&apos;dan Kartalkaya&apos;ya tırmanan yolun üzerinde, 1050 metre rakımda. Kışın sabah pistlere çıkıp akşam şöminenin
              başına dönersiniz; yazın serin havada Gölcük, Abant ve Yedigöller günübirlik mesafede.
            </p>
            <p>Burada kalanlar genellikle iki şey ister: iyi bir uyku ve sabah pencereden bakınca dağları görmek. İkisi de var.</p>
          </div>
          <Link href="/hakkimizda" className="btn btn-line mt-10">
            Bizi tanıyın
          </Link>
        </div>
        <div className="relative lg:col-span-6 lg:col-start-7">
          <RevealImage className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
            <Photo image={villaPhotos.entrance} sizes="(min-width: 1024px) 45vw, 100vw" />
          </RevealImage>
        </div>
      </section>

      {/* Galeri önizleme */}
      <section aria-labelledby="galeri-baslik" className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="galeri-baslik" className="text-[2.4rem] sm:text-5xl lg:text-6xl">
              Galeri
            </h2>
            <Link href="/galeri" className="link-draw pb-1 text-[0.95rem]">
              Tüm fotoğraflar
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
            {gallery.slice(0, 5).map((img, i) => (
              <Link
                key={img.alt}
                href="/galeri"
                aria-label={`Galeriyi açın: ${img.alt}`}
                className={`group relative overflow-hidden rounded-[1rem] ${
                  i === 0 ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto" : "aspect-square"
                }`}
              >
                <Photo image={img} sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} label={i === 0} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bolu rehberi */}
      <section aria-labelledby="rehber-baslik" className="container-x py-24 md:py-36">
        <div className="max-w-2xl">
          <h2 id="rehber-baslik" className="text-[2.4rem] sm:text-5xl lg:text-6xl">
            Bolu&apos;da gezilecek yerler
          </h2>
          <p className="mt-4 text-lg text-stone">Villadan çıkıp gidebileceğiniz yerler. Her biri için küçük bir rehber hazırladık.</p>
        </div>
        <ul className="mt-12 border-t border-mist">
          {places.slice(0, 4).map((p) => (
            <li key={p.slug} className="border-b border-mist">
              <Link href={`/bolu-turistik-yerler/${p.slug}`} className="group grid items-center gap-5 py-7 sm:grid-cols-[9rem_1fr] md:grid-cols-[12rem_1fr_auto] md:gap-10 md:py-9">
                <div className="relative aspect-[3/2] overflow-hidden rounded-[0.9rem] sm:aspect-square md:aspect-[4/3]">
                  <Photo image={p.images[0]} sizes="(min-width: 768px) 12rem, (min-width: 640px) 9rem, 100vw" label={false} />
                </div>
                <div>
                  <h3 className="text-3xl transition-colors duration-300 group-hover:text-moss md:text-4xl">{p.name}</h3>
                  <p className="mt-2 max-w-xl text-stone">{p.lede}</p>
                </div>
                <span className="hidden text-[0.9rem] text-stone md:block">
                  <span className="link-draw">Rehberi okuyun</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/bolu-turistik-yerler" className="btn btn-line mt-10">
          Tüm yerleri görün
        </Link>
      </section>

      {/* SSS */}
      <section aria-labelledby="sss-baslik" className="container-x grid gap-10 pb-28 md:grid-cols-12 md:pb-36">
        <h2 id="sss-baslik" className="text-[2.4rem] sm:text-5xl md:col-span-4">
          Sık sorulanlar
        </h2>
        <div className="md:col-span-8">
          <Faq />
        </div>
      </section>
    </>
  );
}
