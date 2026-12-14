import Image from "next/image";
import type { SiteImage, Tone } from "@/content/rooms";
import blurData from "@/content/blur.json";

// Yüklenirken gösterilen bulanık önizlemeler (npm run blur ile üretilir).
const blurs: Record<string, string> = blurData;

type Props = {
  image: SiteImage;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Yer tutucularda küçük "görsel eklenecek" etiketi gösterilsin mi */
  label?: boolean;
  /** Fotoğraf kırpılmadan sığdırılsın mı */
  contain?: boolean;
  /** object-position sınıfları, ör. "object-[70%_50%] md:object-center" */
  position?: string;
};

const palettes: Record<Tone, { sky: [string, string]; ridges: [string, string, string]; water?: string }> = {
  dawn: { sky: ["#ead9c0", "#f4f1ea"], ridges: ["#a7b2ab", "#71877a", "#36503f"] },
  forest: { sky: ["#d5dfd8", "#eef1ec"], ridges: ["#87a08d", "#4b6a55", "#1d3a2c"] },
  snow: { sky: ["#dfe6ea", "#f7f8f6"], ridges: ["#d0d9dc", "#a5b5b9", "#6b7e81"] },
  dusk: { sky: ["#3b4a55", "#9a8170"], ridges: ["#55595e", "#30393b", "#15211c"] },
  lake: { sky: ["#d8e3e6", "#f2f5f3"], ridges: ["#94aaa9", "#5b7a76", "#2c4843"], water: "#b5c9cc" },
};

function seeded(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function ridge(rand: () => number, base: number, amp: number) {
  // Sivri, düzensiz dağ sırtı: rastgele aralıklı tepe ve eyer noktaları.
  let d = `M0 300 L0 ${(base - rand() * amp * 0.4).toFixed(1)}`;
  let x = 0;
  while (x < 400) {
    x += 18 + rand() * 46;
    const peak = rand() > 0.5;
    const y = base - (peak ? amp * (0.55 + rand() * 0.45) : amp * rand() * 0.35);
    d += ` L${Math.min(x, 400).toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d} L400 300 Z`;
}

function Placeholder({ image, label }: { image: SiteImage; label: boolean }) {
  const p = palettes[image.tone ?? "forest"];
  const rand = seeded(image.alt);
  return (
    <div
      role="img"
      aria-label={image.alt}
      className="absolute inset-0 overflow-hidden"
      style={{ background: `linear-gradient(180deg, ${p.sky[0]}, ${p.sky[1]})` }}
    >
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d={ridge(rand, 150, 70)} fill={p.ridges[0]} />
        <path d={ridge(rand, 195, 60)} fill={p.ridges[1]} />
        {p.water && <rect x="0" y="235" width="400" height="65" fill={p.water} />}
        <path d={ridge(rand, p.water ? 245 : 240, 40)} fill={p.ridges[2]} />
      </svg>
      {label && (
        <span className="absolute bottom-3 left-3 rounded-full bg-black/25 px-2.5 py-1 text-[0.7rem] text-white/90 backdrop-blur-sm">
          Fotoğraf eklenecek
        </span>
      )}
    </div>
  );
}

/** Gerçek fotoğraf varsa next/image, yoksa manzara yer tutucusu. Ebeveyn `relative` ve boyutlu olmalı. */
export function Photo({ image, sizes, priority, className = "", label = true, contain, position = "" }: Props) {
  return (
    <div className={`photo-zoom absolute inset-0 overflow-hidden ${className}`}>
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={80}
          placeholder={blurs[image.src] ? "blur" : "empty"}
          blurDataURL={blurs[image.src]}
          // objectFit satır içi verilir: Next bulanık önizlemeyi de aynı biçimde yerleştirir.
          className={position}
          style={{ objectFit: contain ? "contain" : "cover" }}
        />
      ) : (
        <Placeholder image={image} label={label} />
      )}
    </div>
  );
}
