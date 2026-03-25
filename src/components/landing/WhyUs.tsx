import { motion } from "framer-motion";
import { Hammer, GraduationCap, Users, Building, Briefcase } from "lucide-react";
const trainingImg = "https://pqf3k4ltkkhtm2vl.public.blob.vercel-storage.com/13.jpeg";

const points = [
  { icon: Hammer, title: "Praktik Langsung", desc: "Setiap hari praktik dengan perangkat nyata" },
  { icon: GraduationCap, title: "Dibimbing Sampai Paham", desc: "Mentor profesional sabar membimbing" },
  { icon: Users, title: "Support Alumni", desc: "Grup alumni aktif untuk konsultasi berkelanjutan" },
  { icon: Building, title: "Fasilitas Lengkap + Mess", desc: "Tinggal gratis selama pelatihan berlangsung" },
  { icon: Briefcase, title: "Siap Kerja & Usaha", desc: "Cocok untuk cari kerja atau buka usaha mandiri" },
];

export default function WhyUs() {
  return (
    <section className="py-20 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-8">
              Kenapa <span className="text-primary">Zein Training Center</span>?
            </h2>
            <div className="space-y-5">
              {points.map((p, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
                    <p.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-0.5">{p.title}</h4>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <img src={trainingImg} alt="Pelatihan di LPK Zein" className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]" />
            <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground px-6 py-3 rounded-xl font-bold text-sm shadow-lg">
              100% Praktik Nyata
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
