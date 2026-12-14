"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { nav, site } from "@/content/site";
import { whatsappLink, telLink } from "@/lib/whatsapp";
import { ChevronIcon, CloseIcon, WhatsAppIcon } from "./icons";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="shrink-0" aria-label={`${site.name}, ana sayfa`}>
      <Image src={light ? "/images/logo/binelli-light.svg" : "/images/logo/binelli.svg"} alt="" width={1015} height={157} priority className="h-8 w-[12.9rem] md:h-9 md:w-[14.55rem]" />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Sayfa değişince mobil menüyü kapat (render sırasında, efekt olmadan).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const overlay = pathname === "/" && !scrolled && !open;

  return (
    <>
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fir focus:px-4 focus:py-2 focus:text-snow"
      >
        İçeriğe geç
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ease-soft ${
          overlay ? "bg-transparent text-snow" : "bg-snow/92 text-fir shadow-[0_1px_0_var(--color-mist)] backdrop-blur-md"
        }`}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
          <Logo light={overlay} />

          <nav aria-label="Ana menü" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.95rem]">
              {nav.slice(1).map((item) =>
                item.children ? (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className="link-draw inline-flex items-center gap-1 whitespace-nowrap py-2"
                    >
                      {item.label}
                      <ChevronIcon className="size-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                    </Link>
                    <div className="invisible absolute left-1/2 top-full w-[26rem] -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-300 ease-soft group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="grid grid-cols-2 gap-x-1 rounded-2xl border border-mist bg-paper p-2 text-fir shadow-[0_18px_40px_-20px_rgba(20,41,31,0.35)]">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              aria-current={pathname === c.href ? "page" : undefined}
                              className="block rounded-xl px-4 py-2.5 transition-colors hover:bg-snow aria-[current=page]:bg-snow"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className="link-draw py-2"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn hidden min-h-11 py-2 text-[0.9rem] md:inline-flex ${overlay ? "btn-light" : "btn-solid"}`}
            >
              Rezervasyon
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobil-menu"
              aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
              className="-mr-2 grid size-12 place-items-center lg:hidden"
            >
              {open ? (
                <CloseIcon />
              ) : (
                <span aria-hidden className="flex w-6 flex-col gap-[7px]">
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-full bg-current" />
                  <span className="ml-auto h-px w-4 bg-current" />
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobil-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menü"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-[45] overflow-y-auto bg-snow lg:hidden"
          >
            <nav aria-label="Mobil menü" className="container-x flex min-h-full flex-col pb-[max(2rem,env(safe-area-inset-bottom))] pt-4">
              <ul>
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i + 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-mist"
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) && (item.href !== "/" || pathname === "/") ? "page" : undefined}
                      className="flex min-h-14 items-center font-display text-[1.65rem] leading-tight aria-[current=page]:text-moss"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <ul className="-mt-1 grid grid-cols-2 gap-x-4 pb-4">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              aria-current={pathname === c.href ? "page" : undefined}
                              className="flex min-h-11 items-center text-stone aria-[current=page]:text-fir"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto pt-10">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-solid w-full">
                  <WhatsAppIcon />
                  WhatsApp&apos;tan rezervasyon
                </a>
                <a href={telLink} className="mt-3 flex min-h-11 items-center justify-center text-stone">
                  {site.phone.display}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
