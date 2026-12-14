import { faq } from "@/content/faq";
import { JsonLd } from "./JsonLd";
import { PlusIcon } from "./icons";

export function Faq() {
  return (
    <div className="faq">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <div className="border-t border-mist">
        {faq.map((f) => (
          <details key={f.q} name="sss" className="border-b border-mist">
            <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-lg md:text-xl">
              <span>{f.q}</span>
              <PlusIcon className="faq-icon size-5 shrink-0 text-moss" />
            </summary>
            <p className="max-w-2xl pb-6 text-stone">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
