import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { RevealImage } from "@/components/Reveal";
import { villaPhotos } from "@/content/villa";

export const metadata: Metadata = pageMeta({
  title: "Hakkımızda",
  description: "Binelli Kartalkaya: Bolu'da, Kartalkaya yolunda 1050 metre rakımda 5 odalı villamız. Villanın tamamı sizin, başkalarıyla paylaşmazsınız.",
  path: "/hakkimizda",
});

/* TODO(müşteri): firmanın gerçek hikâyesi (kuruluş, aile, isim nereden geliyor) bu sayfaya yazılacak. */
const values = [
  {
    title: "Villanın tamamı sizin",
    body: "Odaları ayrı ayrı kiralamıyoruz. Aileniz ya da arkadaş grubunuzla geldiğinizde evi başkalarıyla paylaşmazsınız.",
  },
  {
    title: "Beş oda",
    body: "Herkesin çekileceği bir odası, akşam bir araya geleceği bir ev.",
  },
  {
    title: "Yol arkadaşlığı",
    body: "Kar durumu, açık pistler, Yedigöller yolu açık mı… Bölgeyi biliyoruz; sormanız yeterli.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="1050 metrede bir ev"
        lede="Binelli, Kartalkaya'ya çıkan yolun üzerinde, dağ manzaralı, 5 odalı bir villa. Amacımız basit: gelen herkesin kendini evinde hissetmesi."
        crumbs={[{ name: "Hakkımızda", path: "/hakkimizda" }]}
      />

      <div className="container-x grid gap-10 md:grid-cols-12">
        <RevealImage className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] md:col-span-8 md:aspect-[16/10]">
          <Photo image={villaPhotos.aerial} sizes="(min-width: 768px) 66vw, 100vw" priority />
        </RevealImage>
        <div className="relative hidden aspect-[4/3] self-end overflow-hidden rounded-[1.25rem] md:col-span-4 md:block">
          <Photo image={villaPhotos.evening} sizes="33vw" />
        </div>
      </div>

      <section className="container-x grid gap-10 py-20 md:grid-cols-12 md:py-32">
        <h2 className="text-[2.4rem] sm:text-5xl md:col-span-5">Neden 1050 metre?</h2>
        <div className="prose-body text-lg text-stone md:col-span-6 md:col-start-7">
          <p>
            Bu yükseklikte hava başka. Yaz geceleri serin geçer, kışın kar sık yağar; yola çıkmadan önce güncel durumu bize sorabilirsiniz. Kartalkaya&apos;nın pistlerine yakınız,
            Bolu&apos;nun merkezine de uzak değiliz.
          </p>
          <p>
            Villamız, gün boyu dışarıda olan misafirler için. Kayaktan, yürüyüşten ya da uzun bir yoldan dönenlerin aradığı şey belli:
            sıcak bir ev ve sessizlik.
          </p>
        </div>
      </section>

      <section aria-labelledby="neler-sunuyoruz" className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <h2 id="neler-sunuyoruz" className="sr-only">
            Neler sunuyoruz
          </h2>
          <ul className="grid gap-12 md:grid-cols-3 md:gap-10">
            {values.map((v) => (
              <li key={v.title} className="border-t border-fir pt-6">
                <h3 className="text-3xl">{v.title}</h3>
                <p className="mt-4 text-stone">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-24 text-center md:py-32">
        <p className="mx-auto max-w-3xl font-display text-[2rem] leading-tight sm:text-5xl">Villamızı görmek ister misiniz?</p>
        <Link href="/villa" className="btn btn-solid mt-8">
          Villayı inceleyin
        </Link>
      </section>
    </>
  );
}
