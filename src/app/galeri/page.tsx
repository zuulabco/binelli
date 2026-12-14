import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageIntro } from "@/components/PageIntro";
import { GalleryGrid } from "@/components/GalleryGrid";
import { gallery } from "@/content/gallery";

export const metadata: Metadata = pageMeta({
  title: "Villa Fotoğrafları",
  description:
    "Binelli Kartalkaya villa fotoğrafları: dağ manzaralı dış cephe, ışıklandırılmış bahçe, şömineli salon, yemek alanı ve odalar.",
  path: "/galeri",
});

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        title="Galeri"
        lede="Villadan, bahçeden, salondan ve odalardan kareler."
        crumbs={[{ name: "Galeri", path: "/galeri" }]}
      />
      <div className="container-x pb-28 md:pb-40">
        <GalleryGrid images={gallery} />
      </div>
    </>
  );
}
