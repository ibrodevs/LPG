import { motion } from "framer-motion";
import { CheckCircle2, Container, Clock, Zap } from "lucide-react";

export default function Solution() {
  return (
    <section id="solution" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/95 to-navy-950" />
      </div>

      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="pill mb-5">
            <Zap size={14} className="text-cyan-accent" /> Практическое решение
          </span>
          <h2 className="h-display text-4xl sm:text-5xl font-bold text-white">
            СУГ — это{" "}
            <span className="bg-gradient-to-r from-cyan-accent to-brand-blue bg-clip-text text-transparent">
              чистая энергия
            </span>{" "}
            без трубы
          </h2>
          <p className="mt-6 text-white/80">
            Сжиженный углеводородный газ не зависит от магистральных
            трубопроводов. Он поставляется автономно, хранится локально и
            внедряется по всей территории страны. По данным IEA, выбросы CO₂ на
            30–45% ниже, чем у угля. PM2.5 и сажа практически отсутствуют.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-cyan-accent/10 border border-cyan-accent/30 p-5">
              <div className="font-display text-3xl font-bold text-cyan-accent">
                –30–45%
              </div>
              <div className="text-sm text-white/80 mt-1">выбросов CO₂</div>
            </div>
            <div className="rounded-2xl bg-cyan-accent/10 border border-cyan-accent/30 p-5">
              <div className="font-display text-3xl font-bold text-cyan-accent">
                PM2.5 ≈ 0
              </div>
              <div className="text-sm text-white/80 mt-1">практически без сажи</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-4"
        >
          {[
            {
              icon: CheckCircle2,
              title: "Решение для всей страны",
              desc: "СУГ применим в любом регионе — от мегаполисов до удалённых посёлков.",
            },
            {
              icon: Container,
              title: "Автономное газоснабжение",
              desc: "Без зависимости от магистральных трубопроводов и зимних перебоев.",
            },
            {
              icon: Clock,
              title: "Внедрение за один сезон",
              desc: "Быстрый запуск инфраструктуры — эффект уже в ближайшую зиму.",
            },
          ].map((c, i) => (
            <div
              key={i}
              className="flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-accent text-navy-950">
                <c.icon size={22} />
              </div>
              <div>
                <div className="font-display text-lg font-semibold text-white">
                  {c.title}
                </div>
                <div className="mt-1 text-sm text-white/70">{c.desc}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
