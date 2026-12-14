import { whatsappLink } from "@/lib/whatsapp";
import { site } from "@/content/site";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp ile yazın: ${site.phone.display}`}
      className={`fab-enter group fixed z-40 items-center gap-2.5 rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-10px_rgba(10,60,30,0.6)] transition-transform duration-300 ease-soft hover:-translate-y-0.5 active:scale-95 flex bottom-[max(1.1rem,env(safe-area-inset-bottom))] right-[max(1.1rem,env(safe-area-inset-right))] size-14 justify-center md:size-auto md:py-3.5 md:pl-4 md:pr-5`}
    >
      <WhatsAppIcon className="size-7 md:size-6" />
      <span className="hidden text-[0.95rem] font-medium md:inline">WhatsApp</span>
    </a>
  );
}
