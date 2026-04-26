import { motion } from "framer-motion";
import { useRef } from "react";
import {
  Ruler,
  Truck,
  Wrench,
  Activity,
  Headphones,
  Radio,
  AlertTriangle,
  Building2,
} from "lucide-react";

const services = [
  { icon: Ruler, title: "Проектирование", desc: "Индивидуальные решения под объект и нагрузки." },
  { icon: Truck, title: "Поставка", desc: "Логистика газгольдеров и СУГ по всей стране." },
  { icon: Wrench, title: "Монтаж", desc: "Сертифицированные бригады, сроки под ключ." },
  { icon: Activity, title: "Пусконаладка", desc: "Полный цикл запуска и испытаний." },
  { icon: Headphones, title: "Сервис 24/7", desc: "Круглосуточная поддержка операторов." },
  { icon: Radio, title: "Телеметрия", desc: "Удалённый мониторинг давления и расхода." },
  { icon: AlertTriangle, title: "Аварийное реагирование", desc: "Выезд бригады в нормативные сроки." },
  { icon: Building2, title: "Решения для ЖКХ", desc: "Котельные для жилых комплексов и районов." },
];

function ServiceCard({ s, i }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: (i % 4) * 0.07 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition hover:border-cyan-accent/40"
    >
      {/* cursor glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(220px circle at var(--mx) var(--my), rgba(0,194,184,0.18), transparent 60%)",
        }}
      />
      <div className="relative">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-accent/15 text-cyan-accent transition group-hover:bg-cyan-accent group-hover:text-navy-950 group-hover:scale-110">
          <s.icon size={22} />
        </div>
        <div className="font-display text-lg font-semibold text-white">
          {s.title}
        </div>
        <div className="mt-1.5 text-sm text-white/65">{s.desc}</div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-section-dark py-24">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/90 to-navy-950" />
      </div>
      <div className="container-x relative">
        <div className="max-w-3xl">
          <span className="pill mb-5">Наши решения</span>
          <h2 className="h-display text-4xl sm:text-5xl font-bold text-white">
            Полный цикл — от проекта до сервиса
          </h2>
          <p className="mt-5 text-white/75">
            Мы берём на себя весь технологический контур: от инженерных
            изысканий до круглосуточного обслуживания готовой системы.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <ServiceCard key={i} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
