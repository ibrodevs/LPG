import { motion } from "framer-motion";
import { Factory, Sprout, Scale, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Factory,
    title: "Снижение выбросов",
    desc: "Устранение источника загрязнения за счёт перехода на более чистое топливо и повышения эффективности теплогенерации.",
  },
  {
    icon: Sprout,
    title: "Компенсация остатка",
    desc: "Снижение остаточных выбросов за счёт лесовосстановления и природного поглощения CO₂.",
  },
  {
    icon: Scale,
    title: "Результат для системы",
    desc: "Устойчивое снижение загрязнения, стабильное улучшение качества воздуха и снижение нагрузки на систему.",
  },
];

export default function Logic() {
  return (
    <section className="relative overflow-hidden bg-section-dark py-24">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/90 to-navy-950" />
      </div>
      <div className="container-x relative">
        <div className="max-w-3xl">
          <span className="pill mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
            Решение начинается с источника, а не с его последствий
          </span>
          <h2 className="h-display text-4xl sm:text-5xl font-bold text-white">
            Единственная логика решения
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3 relative">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, rotate: -0.3 }}
              className="glass-card grad-border relative p-7"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-accent/15 text-cyan-accent">
                <s.icon size={22} />
              </div>
              <div className="font-display text-xl font-semibold text-white">
                {s.title}
              </div>
              <p className="mt-2 text-sm text-white/70">{s.desc}</p>
              {i < steps.length - 1 && (
                <ArrowRight
                  className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-cyan-accent md:block"
                  size={22}
                />
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 rounded-2xl border border-white/10 bg-gradient-to-br from-brand-green/15 to-cyan-accent/10 p-8 lg:grid-cols-[1fr_2fr] lg:items-center">
          <div className="font-display text-2xl font-bold text-white">
            Сначала снижаются выбросы.
            <br />
            <span className="text-cyan-accent">Затем — компенсация.</span>
          </div>
          <p className="text-white/80">
            Сначала устраняется источник выбросов, и только остаток может
            компенсироваться. Любая попытка компенсировать без снижения
            выбросов не работает. Нельзя компенсировать то, что можно не
            выбрасывать.
          </p>
        </div>
      </div>
    </section>
  );
}
