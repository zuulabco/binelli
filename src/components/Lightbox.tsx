"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { SiteImage } from "@/content/rooms";
import { Photo } from "./Photo";
import { ChevronIcon, CloseIcon } from "./icons";

const Ctx = createContext<(image: SiteImage, opener: HTMLButtonElement) => void>(() => {});

/** İçindeki LightboxTrigger'lara tıklanınca, verilen görseller arasında gezilebilen tam ekran görüntüleyici açılır. */
export function LightboxGroup({ images, children }: { images: SiteImage[]; children: React.ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const open = useCallback(
    (image: SiteImage, opener: HTMLButtonElement) => {
      openerRef.current = opener;
      setIndex(Math.max(0, images.findIndex((i) => i.src === image.src)));
    },
    [images],
  );
  const close = useCallback(() => {
    setIndex(null);
    openerRef.current?.focus();
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  // Fotoğrafın ve düğmelerin dışındaki boşluğa tıklayınca kapanır.
  const onBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("button")) return;
    const img = e.currentTarget.querySelector("img");
    if (img?.naturalWidth) {
      // object-contain: görselin kutu içinde gerçekten kapladığı alan hesaplanır.
      const box = img.getBoundingClientRect();
      const scale = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight);
      const insideX = Math.abs(e.clientX - (box.left + box.width / 2)) <= (img.naturalWidth * scale) / 2;
      const insideY = Math.abs(e.clientY - (box.top + box.height / 2)) <= (img.naturalHeight * scale) / 2;
      if (insideX && insideY) return;
    }
    close();
  };

  // Mobilde kaydırarak geçiş
  const touchX = useRef<number | null>(null);

  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence>
        {index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Fotoğraf görüntüleyici"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex flex-col bg-[#0b1611]/95 text-snow"
            onClick={onBackdrop}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className="flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
              <p className="text-[0.9rem] tabular-nums text-snow/70" aria-live="polite">
                {index + 1} / {images.length}
              </p>
              <button ref={closeRef} type="button" onClick={close} aria-label="Kapat" className="grid size-12 place-items-center">
                <CloseIcon />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-20">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={index}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full max-w-6xl"
                >
                  <Photo image={images[index]} sizes="(min-width: 1152px) 72rem, 100vw" contain />
                </motion.div>
              </AnimatePresence>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Önceki fotoğraf"
                className="absolute left-3 hidden size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20 md:grid"
              >
                <ChevronIcon className="size-5 rotate-90" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Sonraki fotoğraf"
                className="absolute right-3 hidden size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20 md:grid"
              >
                <ChevronIcon className="size-5 -rotate-90" />
              </button>
            </div>
            <p className="px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center text-[0.95rem] text-snow/80">{images[index].alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

/** Ebeveyni dolduran tıklanabilir fotoğraf. Ebeveyn `relative` ve boyutlu olmalı. */
export function LightboxTrigger({
  image,
  sizes,
  priority,
  label,
  className = "",
}: {
  image: SiteImage;
  sizes: string;
  priority?: boolean;
  label?: boolean;
  className?: string;
}) {
  const open = useContext(Ctx);
  return (
    <button
      type="button"
      onClick={(e) => open(image, e.currentTarget)}
      aria-label={`Büyüt: ${image.alt}`}
      className={`group absolute inset-0 cursor-zoom-in overflow-hidden ${className}`}
    >
      <Photo image={image} sizes={sizes} priority={priority} label={label} />
    </button>
  );
}
