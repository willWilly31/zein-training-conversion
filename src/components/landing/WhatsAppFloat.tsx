import { MessageCircle } from "lucide-react";

const WA_LINK = "https://wa.me/+62812-6941-3344?text=Halo%20Admin%2C%20saya%20ingin%20bertanya%20tentang%20pelatihan";

export default function WhatsAppFloat() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform"
      aria-label="Chat WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
