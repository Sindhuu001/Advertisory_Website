import { MessageCircleMore } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-[#22c55e] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(34,197,94,0.3)] hover:-translate-y-1"
      href="https://wa.me/919876543210"
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircleMore className="h-5 w-5" />
      WhatsApp Admissions
    </a>
  );
}
