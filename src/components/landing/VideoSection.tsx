import { motion } from "framer-motion";
import video1 from "@/assets/video-1.mp4";
import video2 from "@/assets/video-2.mp4";

export default function VideoSection() {
  return (
    <section className="py-20 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Lihat Langsung <span className="text-primary">Suasana Pelatihan</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {[video1, video2].map((vid, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
              <video controls className="w-full rounded-2xl border border-border shadow-xl" preload="metadata">
                <source src={vid} type="video/mp4" />
              </video>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
