import { motion } from "framer-motion";
import { CheckSquare } from "lucide-react";

const requirements = [
  "Fotokopi KTP (1 lembar)",
  "Fotokopi KK (1 lembar)",
  "Fotokopi Ijazah terakhir (1 lembar)",
  "Pas foto 3×4 (2 lembar)",
];

export default function RequirementsSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Persyaratan <span className="text-primary">Pendaftaran</span>
          </h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-2xl p-8">
          <ul className="space-y-4">
            {requirements.map((r, i) => (
              <li key={i} className="flex items-center gap-3">
                <CheckSquare size={20} className="text-primary flex-shrink-0" />
                <span className="font-medium">{r}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
