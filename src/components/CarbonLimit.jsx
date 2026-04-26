import { motion } from "framer-motion";
import { Leaf, TreePine, Scale } from "lucide-react";

export default function CarbonLimit() {
  return (
    <section className="relative overflow-hidden bg-section-green py-24">
      <img
        src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2400&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900/80 via-forest-900/70 to-forest-900/95" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="pill mb-5 bg-white/15">
            <Leaf size={14} /> Источник выбросов
          </span>
          <h2 className="h-display text-4xl sm:text-5xl font-bold text-white">
            Уголь перегружает систему
          </h2>
          <p className="mt-6 text-white/85">
            Уголь — это углерод, накопленный за миллионы лет. При сжигании он
            высвобождается в виде CO₂. В отопительный сезон выбросы резко
            возрастают и формируют пиковую нагрузку на атмосферу. Природная
            система не успевает их поглощать — углеродный баланс нарушается.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: TreePine,
              big: "5,6%",
              title: "территории страны",
              desc: "занимают леса",
            },
            {
              icon: Leaf,
              big: "9 млн т",
              title: "CO₂",
              desc: "не компенсируются природой",
            },
            {
              icon: Scale,
              big: "до 50%",
              title: "выбросов CO₂",
              desc: "не компенсируется природой",
            },
          ].map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-white/15 bg-brand-green/15 p-7 backdrop-blur-sm"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
                <c.icon size={22} />
              </div>
              <div className="font-display text-4xl font-bold text-white">
                {c.big}
              </div>
              <div className="mt-2 font-medium text-white/95">{c.title}</div>
              <div className="text-sm text-white/70">{c.desc}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-xs text-white/55">Источник: BTR Кыргызстан, 2025 · FAO</div>
      </div>
    </section>
  );
}
