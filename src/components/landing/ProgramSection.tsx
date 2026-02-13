import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const WA_REGULER = "https://wa.me/6281269413344?text=Halo%20Admin%2C%20saya%20ingin%20daftar%20Kelas%20Reguler";
const WA_PRIVATE = "https://wa.me/6281269413344?text=Halo%20Admin%2C%20saya%20ingin%20daftar%20Kelas%20Private";

const reguler = [
  "5–15 siswa per batch",
  "Durasi 1 bulan",
  "Senin–Sabtu | 10.00–16.00",
  "Gratis mess, modul, toolkit, kaos",
  "Gratis mengulang bulan berikutnya",
  "Gratis NIB",
  "Sertifikat resmi",
];

const privatee = [
  "1–3 siswa saja",
  "2 bulan intensif",
  "1 bulan magang (opsional)",
  "Jadwal fleksibel",
  "Gratis 1 set alat service siap kerja",
  "Pendampingan fokus & personal",
  "Gratis NIB & sertifikat resmi",
];

export default function ProgramSection() {
  return (
    <section id="program" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Pilih <span className="text-primary">Program</span> Pelatihan
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Dua pilihan kelas yang bisa disesuaikan dengan kebutuhan kamu.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Reguler */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="p-8">
              <h3 className="text-xl font-extrabold mb-1">Kelas Reguler</h3>
              <p className="text-muted-foreground text-sm mb-6">Belajar bersama dalam kelompok</p>
              <div className="mb-6">
                <span className="text-sm text-muted-foreground">Pendaftaran Rp500.000 +</span>
                <div className="text-3xl font-extrabold text-primary">Rp3.500.000</div>
                <span className="text-xs text-muted-foreground">sekali bayar</span>
              </div>
              <ul className="space-y-3 mb-8">
                {reguler.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <Check size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href={WA_REGULER} target="_blank" rel="noopener noreferrer" className="block text-center bg-primary text-primary-foreground font-bold py-3.5 rounded-xl hover:brightness-110 transition">
                Pilih Kelas Reguler
              </a>
            </div>
          </motion.div>

          {/* Private */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-card border-2 border-accent rounded-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold px-4 py-1.5 rounded-bl-xl flex items-center gap-1">
              <Star size={12} /> RECOMMENDED
            </div>
            <div className="p-8">
              <h3 className="text-xl font-extrabold mb-1">Kelas Private</h3>
              <p className="text-muted-foreground text-sm mb-6">Bimbingan personal & intensif</p>
              <div className="mb-6">
                <span className="text-sm text-muted-foreground">Pendaftaran Rp500.000 +</span>
                <div className="text-3xl font-extrabold text-accent">Rp10.000.000</div>
                <span className="text-xs text-muted-foreground">sekali bayar</span>
              </div>
              <ul className="space-y-3 mb-8">
                {privatee.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href={WA_PRIVATE} target="_blank" rel="noopener noreferrer" className="block text-center bg-accent text-accent-foreground font-bold py-3.5 rounded-xl hover:brightness-110 transition">
                Pilih Kelas Private
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
