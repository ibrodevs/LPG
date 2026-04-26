import { motion } from "framer-motion";
import { ShieldCheck, Layers, Map, Users } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

const stats = [
  { v: 12, suffix: "+", l: "лет в энергетике" },
  { v: 60, suffix: "+", l: "реализованных объектов" },
  { v: null, raw: "24/7", l: "сервис и телеметрия" },
  { v: 100, suffix: "%", l: "соответствие нормам" },
];

export default function About() {
  return (
    <section id="about" className="relative bg-section-dark py-24">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="pill mb-5">О компании</span>
          <h2 className="h-display text-4xl sm:text-5xl font-bold text-white">
            Инженерная компания
            <br />
            полного цикла
          </h2>
          <p className="mt-6 text-white/80">
            LPG Management — это инженерная команда, которая строит автономные
            системы теплоснабжения на сжиженном газе. Мы проектируем,
            поставляем, монтируем и обслуживаем объекты «под ключ» — для
            государства, ЖКХ, застройщиков и промышленности.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: ShieldCheck,
                t: "Надёжность",
                d: "Соответствие нормам, лицензии, сертифицированные подрядчики.",
              },
              {
                icon: Layers,
                t: "Полный цикл",
                d: "От инженерных изысканий до сервиса 24/7.",
              },
              {
                icon: Map,
                t: "География",
                d: "Решения для всех регионов Кыргызстана.",
              },
              {
                icon: Users,
                t: "Команда",
                d: "Инженеры, проектировщики и операторы с опытом 10+ лет.",
              },
            ].map((c, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-accent/15 text-cyan-accent">
                  <c.icon size={18} />
                </div>
                <div className="font-display font-semibold text-white">{c.t}</div>
                <div className="mt-1 text-sm text-white/65">{c.d}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1600&q=80"
              alt="Инфраструктура LPG"
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 left-1/2 grid w-[90%] -translate-x-1/2 grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-navy-900/95 p-4 backdrop-blur sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-2xl font-bold text-cyan-accent">
                  {s.raw ? s.raw : <AnimatedNumber value={s.v} suffix={s.suffix} />}
                </div>
                <div className="text-xs text-white/65">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
