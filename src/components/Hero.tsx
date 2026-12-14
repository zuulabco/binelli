"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, animate, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { villaPhotos } from "@/content/villa";
import { whatsappLink } from "@/lib/whatsapp";
import { Photo } from "./Photo";
import { WhatsAppIcon } from "./icons";

const ease = [0.22, 1, 0.36, 1] as const;
const ticks = [0, 250, 500, 750, 1000];

/**
 * Sayfanın tek "an"ı: açılışta ince bir çizgi 0'dan 1050 m'ye yükselir,
 * sayaç eşlik eder, ardından başlık yerine oturur.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);

  const meters = useMotionValue(reduce ? site.altitude : 0);
  const [shown, setShown] = useState(reduce ? site.altitude : 0);

  useEffect(() => {
    if (reduce) return;
    const controls = animate(meters, site.altitude, { duration: 1.8, delay: 0.35, ease });
    const unsub = meters.on("change", (v) => setShown(Math.round(v)));
    return () => {
      controls.stop();
      unsub();
    };
  }, [meters, reduce]);

  const fill = useTransform(meters, [0, 1100], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-fir text-snow">
      <motion.div style={{ y: imgY }} className="absolute inset-0 -z-10 scale-[1.08]">
        <Photo image={villaPhotos.night} sizes="100vw" priority position="object-[72%_50%] md:object-center" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,22,16,0.45)_0%,transparent_25%)]" />
      {/* Metnin okunması için alttan yukarı karartma */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-4/5 bg-[linear-gradient(0deg,rgba(6,14,10,0.92)_0%,rgba(6,14,10,0.72)_40%,rgba(6,14,10,0.32)_72%,transparent_100%)]" />

      <div className="container-x relative flex flex-1 items-end pb-[calc(6rem+env(safe-area-inset-bottom))] pt-28 md:pb-16">
        {/* Altimetre */}
        <div aria-hidden className="absolute bottom-16 right-5 top-28 hidden w-16 sm:block md:right-10">
          <div className="relative h-full">
            <div className="absolute bottom-0 right-0 top-0 w-px bg-snow/25" />
            {ticks.map((t) => (
              <div
                key={t}
                className="absolute right-0 flex translate-y-1/2 items-center gap-2 text-[0.7rem] tabular-nums text-snow/55"
                style={{ bottom: `${(t / 1100) * 100}%` }}
              >
                <span>{t}</span>
                <span className="h-px w-2 bg-snow/40" />
              </div>
            ))}
            <motion.div style={{ height: fill }} className="absolute bottom-0 right-0 w-px origin-bottom bg-lantern">
              <span className="absolute -right-[3px] top-0 size-[7px] -translate-y-1/2 rounded-full bg-lantern" />
              <span className="absolute right-4 top-0 -translate-y-1/2 text-sm font-medium tabular-nums text-lantern">{site.altitude}</span>
            </motion.div>
          </div>
        </div>

        <div className="max-w-3xl pr-0 sm:pr-24">
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-[4.5rem] leading-none tabular-nums text-snow/95 sm:text-[6.5rem] md:text-[8.5rem]"
          >
            <span aria-hidden>{shown}</span>
            <span className="sr-only">{site.altitude}</span>
            <span className="ml-2 align-top font-sans text-lg text-snow/70 sm:text-2xl">m</span>
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease }}
            className="mt-4 text-[2.6rem] sm:text-6xl md:text-7xl"
          >
            Binelli Kartalkaya
            <span className="mt-2 block text-[0.55em] text-snow/80">{site.slogan.charAt(0).toUpperCase() + site.slogan.slice(1)}</span>
          </motion.h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease }}
            className="mt-6 max-w-xl text-lg text-snow/80"
          >
            Bolu&apos;da, Kartalkaya yolunda, bahçeli, 5 odalı kiralık villa. Kışın kayak, yazın göller ve yaylalar.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.45, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link href="#odalar" className="btn btn-light">
              Odalarımızı görün
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line-light">
              <WhatsAppIcon />
              Müsaitlik sorun
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
