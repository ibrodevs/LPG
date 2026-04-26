import { motion } from "framer-motion";
import { Wind, Activity, TrendingDown, Factory } from "lucide-react";

const stats = [
  {
    icon: Wind,
    title: "PM2.5",
    desc: "превышает норму ВОЗ в 10 раз в зимний период",
  },
  {
    icon: Activity,
    title: "Рост заболеваний",
    desc: "дыхательной системы в холодный сезон",
  },
  {
    icon: TrendingDown,
    title: ">1% ВВП потерь",
    desc: "из-за загрязнения воздуха",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative overflow-hidden bg-section-blue py-24">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/85 via-brand-deep/75 to-brand-deep/95" />
      </div>
      <div className="absolute inset-0 grain opacity-30" />
      <div className="glow-orb -top-32 -left-20 h-96 w-96 bg-white/10" />
      <div className="glow-orb -bottom-32 -right-20 h-96 w-96 bg-cyan-accent/30" />

      <div className="container-x relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="pill mb-5 bg-white/15">
            <Factory size={14} /> Системная проблема
          </span>
          <h2 className="h-display text-4xl sm:text-5xl font-bold text-white">
            Проблема <br />
            отопления
          </h2>
          <p className="mt-6 max-w-xl text-white/85">
            Каждую зиму города Кыргызстана накрывает смог. Основной источник —
            уголь. При сжигании он выбрасывает CO₂, PM2.5 и сажу. Это
            воздействие сразу на несколько уровней: здоровье населения, климат и
            экономику.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
              <div className="font-display text-3xl font-bold text-white">
                70–80%
              </div>
              <div className="mt-1 text-sm text-white/80">
                отопления в городах <br />приходится на уголь
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
              <div className="font-display text-xl font-bold text-white">
                CO₂ · PM2.5 · сажа
              </div>
              <div className="mt-1 text-sm text-white/80">
                основные продукты сжигания
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex items-center gap-5 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-brand-deep">
                <s.icon size={26} />
              </div>
              <div>
                <div className="font-display text-lg font-semibold text-white">
                  {s.title}
                </div>
                <div className="text-sm text-white/80">{s.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
