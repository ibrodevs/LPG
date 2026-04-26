import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Flame, ShieldCheck, Clock, Sparkles, Play } from "lucide-react";

const titleA = "«Газ без трубы»";
const titleB = "для надёжного теплоснабжения";

const word = {
  hidden: { y: "120%", opacity: 0 },
  show: (i) => ({
    y: 0,
    opacity: 1,
    transition: { delay: 0.15 + i * 0.06, duration: 0.85, ease: [0.2, 0.7, 0.2, 1] },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden pt-24 pb-20"
    >
      {/* layered background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/65 to-navy-950" />
        <div className="absolute inset-0 bg-grid opacity-60" />
      </div>

      {/* animated mesh blobs */}
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="mesh-blob -top-24 left-[10%] h-[420px] w-[420px] bg-cyan-accent/40 animate-blob" />
        <div
          className="mesh-blob top-[30%] right-[5%] h-[460px] w-[460px] bg-brand-deep/55 animate-blob"
          style={{ animationDirection: "reverse" }}
        />
        <div className="mesh-blob bottom-[-5%] left-[35%] h-[380px] w-[380px] bg-brand-blue/40 animate-blob" />
      </motion.div>

      {/* floating particles (simple deterministic SVG) */}
      <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden>
        {Array.from({ length: 26 }).map((_, i) => {
          const cx = (i * 137) % 100;
          const cy = (i * 53) % 100;
          const r = 1 + ((i * 7) % 3);
          const dur = 6 + (i % 5);
          return (
            <circle
              key={i}
              cx={`${cx}%`}
              cy={`${cy}%`}
              r={r}
              fill="rgba(0,194,184,0.7)"
              opacity={0.35}
            >
              <animate
                attributeName="cy"
                values={`${cy}%;${(cy + 6) % 100}%;${cy}%`}
                dur={`${dur}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.15;0.7;0.15"
                dur={`${dur}s`}
                repeatCount="indefinite"
              />
            </circle>
          );
        })}
      </svg>

      <motion.div style={{ opacity }} className="container-x relative">
        {/* badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <span className="pill border border-white/10">
            <span className="pulse-dot" />
            Энергетические решения · Переход к чистому теплу
          </span>
        </motion.div>

        {/* headline with word reveal */}
        <h1 className="h-display mt-7 text-center text-4xl sm:text-6xl lg:text-[5.25rem] font-extrabold leading-[1.02] text-white">
          <span className="block overflow-hidden">
            <motion.span
              className="inline-block"
              initial="hidden"
              animate="show"
              custom={0}
              variants={word}
            >
              {titleA}
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              custom={1}
              initial="hidden"
              animate="show"
              variants={word}
              className="inline-block text-gradient"
            >
              {titleB}
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mx-auto mt-7 max-w-2xl text-center text-lg text-white/75"
        >
          Современные решения для эффективного и стабильного обеспечения
          теплом. Автономная инфраструктура и сервис&nbsp;24/7.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#contact" className="btn-primary group">
            <Sparkles size={16} className="transition group-hover:rotate-12" />
            Получить коммерческое предложение
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </a>
          <a href="#solution" className="btn-ghost group">
            <Play size={14} className="text-cyan-accent transition group-hover:scale-110" />
            Узнать о технологии
          </a>
        </motion.div>

        {/* feature cards with stagger */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="mt-20 grid gap-4 sm:grid-cols-3"
        >
          {[
            {
              icon: Flame,
              title: "Запуск без магистрального газа",
              desc: "Автономно, в любом регионе страны",
            },
            {
              icon: ShieldCheck,
              title: "Резерв 10–15 дней",
              desc: "Гарантированное теплоснабжение",
            },
            {
              icon: Clock,
              title: "Сервис 24/7",
              desc: "Телеметрия и аварийное реагирование",
            },
          ].map((f, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] } },
              }}
              whileHover={{ y: -6 }}
              className="glass-card grad-border p-6"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-accent/30 to-brand-deep/30 text-cyan-accent ring-1 ring-cyan-accent/30 animate-float-y">
                <f.icon size={22} />
              </div>
              <div className="font-display text-lg font-semibold text-white">
                {f.title}
              </div>
              <div className="mt-1 text-sm text-white/65">{f.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-white/55"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/30 p-1">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="block h-2 w-1 rounded-full bg-cyan-accent"
          />
        </div>
      </motion.div>
    </section>
  );
}
