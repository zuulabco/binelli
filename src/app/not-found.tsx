import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Sayfa bulunamadı" };

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[80svh] flex-col justify-center pb-20 pt-32">
      <p className="font-display text-7xl text-moss md:text-9xl">404</p>
      <h1 className="mt-6 text-4xl md:text-6xl">Bu sayfa yok</h1>
      <p className="mt-4 max-w-lg text-lg text-stone">Bağlantı eskimiş ya da adres yanlış yazılmış olabilir. Villa sayfasına veya ana sayfaya dönebilirsiniz.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/villa" className="btn btn-solid">
          Villayı inceleyin
        </Link>
        <Link href="/" className="btn btn-line">
          Ana sayfaya dönün
        </Link>
      </div>
    </div>
  );
}
