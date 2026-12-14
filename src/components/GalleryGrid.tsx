import type { GalleryImage } from "@/content/gallery";
import { LightboxGroup, LightboxTrigger } from "./Lightbox";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  return (
    <LightboxGroup images={images}>
      <ul className="grid grid-flow-dense auto-rows-[44vw] grid-cols-2 gap-3 sm:auto-rows-[15rem] md:grid-cols-3 md:gap-4 lg:auto-rows-[17rem]">
        {images.map((img, i) => (
          <li key={img.alt} className={`relative overflow-hidden rounded-[1rem] bg-mist ${img.wide ? "col-span-2" : ""}`}>
            <LightboxTrigger image={img} sizes={img.wide ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"} priority={i < 2} />
          </li>
        ))}
      </ul>
    </LightboxGroup>
  );
}
