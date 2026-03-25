import { motion } from "framer-motion";
import { Home, Wifi, Users, MessageCircle, Award, ShieldCheck } from "lucide-react";

const facilities = [
  { icon: Home, title: "Mess Gratis", desc: "Penginapan gratis selama pelatihan" },
  { icon: Wifi, title: "Wi-Fi Gratis", desc: "Akses internet sepuasnya" },
  { icon: Users, title: "Grup Alumni", desc: "Komunitas alumni aktif & suportif" },
  { icon: MessageCircle, title: "Konsultasi Pasca Lulus", desc: "Tanya jawab kapan saja setelah selesai" },
  { icon: Award, title: "Sertifikat Resmi", desc: "Sertifikat diakui untuk melamar kerja" },
  { icon: ShieldCheck, title: "Garansi Bisa", desc: "Jaminan bisa sampai mahir" },
];

const facilityPhotos = [
  "https://pqf3k4ltkkhtm2vl.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-09%20at%2008.13.15%20%281%29.jpeg",
  "https://pqf3k4ltkkhtm2vl.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-09%20at%2008.15.01%20%281%29.jpeg",
  "https://pqf3k4ltkkhtm2vl.public.blob.vercel-storage.com/490528303_9575768159179181_183322253921764556_n.jpg",
];

export default function FacilitiesSection() {
  return (
    <section id="fasilitas" className="py-20 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Fasilitas <span className="text-primary">Lengkap</span>
          </h2>
        </motion.div>

        {/* Photo gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {facilityPhotos.map((src, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="overflow-hidden rounded-xl">
              <img src={src} alt={`Fasilitas pelatihan ${i + 1}`} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-card border border-border rounded-xl p-6 hover:border-primary/40 transition">
              <div className="w-12 h-12 rounded-lg bg-primary/15 text-primary flex items-center justify-center mb-4">
                <f.icon size={24} />
              </div>
              <h4 className="font-bold mb-1">{f.title}</h4>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
