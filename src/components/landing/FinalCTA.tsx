import { motion } from "framer-motion";
import { Clock, MessageCircle } from "lucide-react";

const WA_LINK = "https://wa.me/6281269413344?text=Halo%20Admin%2C%20saya%20ingin%20daftar%20pelatihan";

export default function FinalCTA() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 bg-accent/15 text-accent text-sm font-bold px-4 py-2 rounded-full mb-6">
            <Clock size={16} /> Kuota Terbatas
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
            Kuota Terbatas Setiap Bulan
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Jangan tunda lagi. Ambil langkah pertama menuju karir teknisi HP profesional.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#program" className="shimmer-btn bg-accent text-accent-foreground font-bold text-lg px-10 py-4 rounded-xl hover:brightness-110 transition shadow-lg shadow-accent/20">
              Daftar Sekarang
            </a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 border-2 border-primary text-primary font-bold text-lg px-10 py-4 rounded-xl hover:bg-primary hover:text-primary-foreground transition">
              <MessageCircle size={20} /> Chat WhatsApp Admin
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
