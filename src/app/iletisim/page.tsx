import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/content/site";
import { telLink, whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = pageMeta({
  title: "İletişim ve Rezervasyon",
  description: `Binelli Kartalkaya iletişim: WhatsApp ve telefon ${site.phone.display}. Adres, harita, yol tarifi, giriş çıkış saatleri ve rezervasyon bilgileri.`,
  path: "/iletisim",
});

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&ll=${site.geo.lat},${site.geo.lng}&z=16&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;

  return (
    <>
      <PageIntro
        title="İletişim"
        lede="Rezervasyon, müsaitlik ve yol durumu için en hızlı yol WhatsApp. Tarihlerinizi ve kişi sayınızı yazın, aynı gün dönelim."
        crumbs={[{ name: "İletişim", path: "/iletisim" }]}
      />

      <div className="container-x grid gap-14 pb-28 md:grid-cols-12 md:pb-40">
        <div className="md:col-span-5">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-6 rounded-[1.25rem] bg-fir p-7 text-snow transition-colors hover:bg-fir-2"
          >
            <span>
              <span className="block text-snow/70">WhatsApp</span>
              <span className="mt-1 block font-display text-3xl sm:text-4xl">{site.phone.display}</span>
            </span>
            <WhatsAppIcon className="size-9 shrink-0 text-whatsapp" />
          </a>

          <dl className="mt-10 border-t border-mist">
            <div className="flex items-center justify-between gap-4 border-b border-mist py-5">
              <dt className="text-stone">Telefon</dt>
              <dd>
                <a href={telLink} className="inline-flex min-h-11 items-center gap-2 link-draw">
                  <PhoneIcon className="size-4" />
                  {site.phone.display}
                </a>
              </dd>
            </div>
            {site.email && (
              <div className="flex items-center justify-between gap-4 border-b border-mist py-5">
                <dt className="text-stone">E-posta</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="link-draw">
                    {site.email}
                  </a>
                </dd>
              </div>
            )}
            <div className="flex items-center justify-between gap-4 border-b border-mist py-5">
              <dt className="text-stone">Instagram</dt>
              <dd>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 link-draw">
                  <InstagramIcon className="size-4" />@{site.instagram.handle}
                </a>
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4 border-b border-mist py-5">
              <dt className="text-stone">Adres</dt>
              <dd className="text-right">
                <address className="not-italic">{site.address.display}</address>
                <a href={directions} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center text-moss link-draw">
                  Yol tarifi alın
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-mist py-5">
              <dt className="text-stone">Giriş / çıkış</dt>
              <dd>
                {site.checkIn} / {site.checkOut}
              </dd>
            </div>
          </dl>
          <p className="mt-6 text-[0.95rem] text-stone">Kış aylarında yolda kış lastiği veya zincir gereklidir. Yola çıkmadan önce yazarsanız yol durumunu bildiririz.</p>
        </div>

        <div className="relative min-h-[22rem] overflow-hidden rounded-[1.25rem] bg-mist md:col-span-7 md:min-h-[36rem]">
          <iframe
            title="Binelli Kartalkaya harita konumu"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
          />
        </div>
      </div>
    </>
  );
}
