import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { MapPin, Gauge, Calendar, ArrowUpRight } from "lucide-react";

const projects = [
  {
    img: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1600&q=80",
    title: "Котельная для жилого комплекса",
    location: "Бишкек",
    power: "2,4 МВт",
    period: "2024",
    result:
      "Полный отказ от угля, –62% выбросов CO₂ в первый сезон, стабильная подача тепла зимой.",
    tags: ["ЖК", "Модульная", "Газгольдер 20 м³"],
  },
  {
    img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=80",
    title: "Промышленный объект",
    location: "Чуйская область",
    power: "5,8 МВт",
    period: "2023–2024",
    result:
      "Переход с мазута на СУГ, сокращение операционных затрат и выбросов сажи до уровня нормы.",
    tags: ["Промышленность", "24/7", "Телеметрия"],
  },
  {
    img: "https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&w=1600&q=80",
    title: "Социальный объект",
    location: "Ошская область",
    power: "1,1 МВт",
    period: "2024",
    result:
      "Автономное теплоснабжение школы. Внедрение за 1 сезон, без подключения к магистральному газу.",
    tags: ["Социальный", "Автономно", "Без магистрали"],
  },
];

function TiltCard({ p, i }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      className="group glass-card overflow-hidden"
    >
      <div className="relative h-52 overflow-hidden" style={{ transform: "translateZ(40px)" }}>
        <img
          src={p.img}
          alt={p.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-white/15 px-3 py-1 text-xs text-white backdrop-blur"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-cyan-accent text-navy-950 opacity-0 transition group-hover:opacity-100">
          <ArrowUpRight size={16} />
        </div>
      </div>
      <div className="p-6" style={{ transform: "translateZ(20px)" }}>
        <div className="font-display text-lg font-semibold text-white">
          {p.title}
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-white/70">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} className="text-cyan-accent" /> {p.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Gauge size={14} className="text-cyan-accent" /> {p.power}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} className="text-cyan-accent" /> {p.period}
          </span>
        </div>
        <p className="mt-4 text-sm text-white/75">{p.result}</p>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative bg-section-dark py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <span className="pill mb-5">Кейсы и проекты</span>
            <h2 className="h-display text-4xl sm:text-5xl font-bold text-white">
              Реализованные объекты
            </h2>
            <p className="mt-5 text-white/75">
              Государственные, промышленные и социальные объекты, переведённые
              на чистое автономное теплоснабжение.
            </p>
          </div>
          <a href="#contact" className="btn-ghost">
            Запросить полный портфель
          </a>
        </div>

        <div className="mt-14 grid gap-6 [perspective:1200px] md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <TiltCard key={i} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
