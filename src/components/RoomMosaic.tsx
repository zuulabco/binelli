import Link from "next/link";
import { rooms } from "@/content/rooms";
import { commonAreas } from "@/content/villa";
import { Photo } from "./Photo";

/** Villanın tek bakışta görünümü: odalar ve salon; bir büyük, dört küçük kare. */
const tiles = [
  ...rooms.map((r) => ({ id: r.slug, name: r.name, image: r.images[0] })),
  { id: "salon", name: "Salon", image: commonAreas[1] },
];
export function RoomMosaic() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
      {tiles.map((tile, i) => (
        <li key={tile.id} className={i === 0 ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto" : "aspect-square"}>
          <Link href={`/villa#${tile.id}`} className="group relative block h-full overflow-hidden rounded-[1.25rem] bg-mist">
            <Photo
              image={tile.image}
              sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
              label={false}
            />
            <span className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-black/35 px-4 py-1.5 font-display text-lg text-snow shadow-lg backdrop-blur-md">{tile.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
