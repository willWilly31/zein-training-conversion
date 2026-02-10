import { motion } from "framer-motion";
import { Landmark, AlertTriangle } from "lucide-react";

export default function PaymentSection() {
  return (
    <section className="py-20 px-4 bg-card/50">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Pembayaran <span className="text-primary">Resmi</span>
          </h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-2xl p-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/15 text-primary mb-6">
            <Landmark size={28} />
          </div>
          <h3 className="text-lg font-bold mb-4">Bank BRI</h3>
          <p className="text-2xl font-extrabold text-primary tracking-wider mb-2">108501001305565</p>
          <p className="text-muted-foreground font-semibold mb-8">A/N: LPK Zein Training Center</p>

          <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 flex items-start gap-3 text-left">
            <AlertTriangle size={20} className="text-accent flex-shrink-0 mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <p>Pembayaran via transfer <strong className="text-foreground">hanya atas nama resmi LPK Zein Training Center</strong>.</p>
              <p className="mt-1">Biaya yang sudah dibayarkan tidak dapat dikembalikan.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
