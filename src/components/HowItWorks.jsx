import { motion } from "framer-motion";
import { Database, Droplets, Gauge, Flame, Home, ArrowRight } from "lucide-react";

const flow = [
  { icon: Database, label: "Газгольдер", note: "хранение СУГ" },
  { icon: Droplets, label: "Испарение", note: "перевод в газовую фазу" },
  { icon: Gauge, label: "Редуцирование", note: "стабильное давление" },
  { icon: Flame, label: "Котельная", note: "сжигание в горелках" },
  { icon: Home, label: "Тепло", note: "потребитель" },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-section-dark py-24">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/90 to-navy-950" />
      </div>
      <div className="container-x relative">
        <div className="max-w-3xl">
          <span className="pill mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" />
            Как работает система
          </span>
          <h2 className="h-display text-4xl sm:text-5xl font-bold text-white">
            От газгольдера до тепла в&nbsp;домах
          </h2>
          <p className="mt-5 text-white/75">
            Полный цикл автономного теплоснабжения «под ключ». Контроль всех
            этапов — от приёмки топлива до доставки тепла потребителю.
          </p>
        </div>

        <div className="mt-14 overflow-x-auto">
          <div className="flex min-w-max items-stretch gap-3 pb-4">
            {flow.map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -8, scale: 1.03 }}
                  className="glass-card w-52 p-6 text-center"
                >
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-accent to-brand-deep text-white shadow-glow">
                    <step.icon size={26} />
                  </div>
                  <div className="font-display text-lg font-semibold text-white">
                    {step.label}
                  </div>
                  <div className="mt-1 text-xs text-white/60">{step.note}</div>
                </motion.div>
                {i < flow.length - 1 && (
                  <ArrowRight className="text-cyan-accent" size={22} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
