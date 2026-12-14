import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/content/site";
import { places } from "@/content/places";
import { whatsappLink, telLink } from "@/lib/whatsapp";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-fir text-snow">
      <div className="container-x pb-[calc(6rem+env(safe-area-inset-bottom))] pt-20 md:pb-10 md:pt-28">
        <p className="font-display text-[2.4rem] leading-[1.05] sm:text-6xl md:text-[5.5rem]">
          {site.slogan.charAt(0).toUpperCase() + site.slogan.slice(1)}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-light">
            <WhatsAppIcon />
            WhatsApp&apos;tan yazın
          </a>
          <a href={telLink} className="btn btn-line-light">
            <PhoneIcon />
            {site.phone.display}
          </a>
        </div>

        <div className="mt-20 grid gap-10 border-t border-white/15 pt-10 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image src="/images/logo/binelli-light.svg" alt={site.name} width={1015} height={157} className="h-9 w-[14.55rem]" />
            <p className="mt-3 text-snow/70">{site.address.display}</p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-snow/85 hover:text-snow"
            >
              <InstagramIcon />@{site.instagram.handle}
            </a>
          </div>
          <div>
            <p className="text-snow/55">Sayfalar</p>
            <ul className="mt-3 space-y-3 md:space-y-1.5">
              {nav
                .filter((n) => !n.children)
                .map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-draw text-snow/85 hover:text-snow">
                      {n.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <p className="text-snow/55">Bolu rehberi</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 md:gap-y-1.5">
              {places.map((p) => (
                <li key={p.slug}>
                  <Link href={`/bolu-turistik-yerler/${p.slug}`} className="link-draw text-snow/85 hover:text-snow">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-snow/55">Konaklama</p>
            <p className="mt-3 text-snow/85">
              Giriş {site.checkIn}, çıkış {site.checkOut}
            </p>
            <p className="mt-1.5 text-snow/85">Rezervasyon WhatsApp üzerinden</p>
          </div>
        </div>

        <p className="mt-16 flex flex-wrap gap-x-4 gap-y-2 text-[0.85rem] text-snow/50">
          <span>
            © {year} {site.name}
          </span>
          <Link href="/fotograf-kaynaklari" className="link-draw hover:text-snow">
            Fotoğraf kaynakları
          </Link>
        </p>
      </div>
    </footer>
  );
}
