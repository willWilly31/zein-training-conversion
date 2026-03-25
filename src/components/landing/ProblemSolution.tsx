import { motion } from "framer-motion";
import { HelpCircle, TrendingDown, BookX, UserX, Wrench } from "lucide-react";

const problems = [
  { icon: HelpCircle, text: "Tidak punya basic service HP" },
  { icon: TrendingDown, text: "Bingung mulai usaha dari mana" },
  { icon: BookX, text: "Belajar tapi tidak praktik langsung" },
  { icon: UserX, text: "Tidak ada pendampingan setelah lulus" },
];

export default function ProblemSolution() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Kenapa Banyak Orang <span className="text-primary">Gagal</span>?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Ini masalah umum yang sering dialami pemula di bidang service HP.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {problems.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-card border border-border rounded-xl p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-destructive/10 text-destructive mb-4">
                <p.icon size={24} />
              </div>
              <p className="font-semibold">{p.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Solution */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-primary/10 border border-primary/20 rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            <img
              src="https://pqf3k4ltkkhtm2vl.public.blob.vercel-storage.com/490528303_9575768159179181_183322253921764556_n.jpg"
              alt="Pelatihan LPK Zein"
              className="w-full h-64 md:h-full object-cover"
            />
            <div className="p-8 md:p-12 text-center md:text-left">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 text-primary mb-6">
                <Wrench size={32} />
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold mb-4">Solusinya?</h3>
              <p className="text-muted-foreground text-lg">
                <strong className="text-foreground">LPK Zein Training Center</strong> memberikan pelatihan praktik langsung dengan pendampingan sampai benar-benar bisa.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
