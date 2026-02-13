import { motion } from "framer-motion";
import heroImg from "@/assets/training-1.jpeg";
import { Award, ShieldCheck, FileText } from "lucide-react";

const WA_LINK = "https://wa.me/6281269413344?text=Halo%20Admin%2C%20saya%20ingin%20konsultasi%20pelatihan";

const trustPoints = [
  { icon: Award, text: "Sertifikat Resmi" },
  { icon: ShieldCheck, text: "Garansi Bisa" },
  { icon: FileText, text: "Gratis NIB Usaha" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* BG image */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Pelatihan Teknisi HP" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 md:py-32">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
          <span className="inline-block bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-6">
            LPK Zein Training Center
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
            Pelatihan Teknisi HP{" "}
            <span className="shimmer-text">Profesional</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            Dari Nol Sampai Siap Kerja & Siap Buka Usaha
          </p>

          {/* Trust points */}
          <div className="flex flex-wrap gap-4 mb-10">
            {trustPoints.map((tp) => (
              <div key={tp.text} className="flex items-center gap-2 bg-secondary/60 backdrop-blur px-4 py-2 rounded-lg">
                <tp.icon size={18} className="text-accent" />
                <span className="text-sm font-semibold">{tp.text}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#program" className="shimmer-btn bg-accent text-accent-foreground font-bold text-base px-8 py-4 rounded-xl text-center hover:brightness-110 transition shadow-lg shadow-accent/20">
              Daftar Sekarang
            </a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="border-2 border-primary text-primary font-bold text-base px-8 py-4 rounded-xl text-center hover:bg-primary hover:text-primary-foreground transition">
              Konsultasi Gratis
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
