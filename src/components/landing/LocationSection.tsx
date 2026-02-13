import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function LocationSection() {
  return (
    <section id="lokasi" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Lokasi <span className="text-primary">Kami</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-2xl p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/15 text-primary flex items-center justify-center flex-shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">LPK Zein Training Center</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Jl. Kebun Kopi Pasar 4 Dusun 7<br />
                  Desa Marindal 1, Kec. Patumbak<br />
                  Kab. Deli Serdang, Sumatera Utara
                </p>
                <p className="mt-3 text-sm font-semibold text-accent">
                  📍 Depan Warkop Razali 2
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-2xl overflow-hidden border border-border h-72">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3982.2!2d98.718!3d3.532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30312f5b0b6b7e5d%3A0x0!2zM8KwMzEnNTUuMiJOIDk4wrA0Myc0LjgiRQ!5e0!3m2!1sid!2sid!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi LPK Zein Training Center"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
