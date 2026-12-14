import Link from "next/link";
import { JsonLd, breadcrumbLd } from "./JsonLd";

type Crumb = { name: string; path: string };

/** İç sayfaların açılışı: içerik haritası (breadcrumb), başlık ve kısa giriş. */
export function PageIntro({
  title,
  lede,
  crumbs,
  children,
}: {
  title: string;
  lede?: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  const all = [{ name: "Ana Sayfa", path: "/" }, ...crumbs];
  return (
    <div className="container-x pb-10 pt-28 md:pb-14 md:pt-36">
      <JsonLd data={breadcrumbLd(all)} />
      <nav aria-label="Sayfa konumu" className="text-[0.85rem] text-stone">
        <ol className="flex flex-wrap items-center gap-x-2">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-2">
              {i < all.length - 1 ? (
                <>
                  <Link href={c.path} className="link-draw">
                    {c.name}
                  </Link>
                  <span aria-hidden className="text-mist">
                    /
                  </span>
                </>
              ) : (
                <span aria-current="page">{c.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1 className="mt-6 max-w-4xl text-[2.6rem] sm:text-6xl md:text-7xl">{title}</h1>
      {lede && <p className="mt-6 max-w-2xl text-lg text-stone md:text-xl">{lede}</p>}
      {children}
    </div>
  );
}
