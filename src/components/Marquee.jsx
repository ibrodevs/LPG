import { Flame, Snowflake, Factory, Truck, Building2, Leaf, Zap, Shield } from "lucide-react";

const items = [
  { icon: Flame, t: "0,2 – 20 МВт" },
  { icon: Snowflake, t: "Резерв 10–15 дней" },
  { icon: Factory, t: "Промышленность" },
  { icon: Truck, t: "Автономная логистика" },
  { icon: Building2, t: "ЖКХ и застройщики" },
  { icon: Leaf, t: "PM2.5 ≈ 0" },
  { icon: Zap, t: "Запуск за 1 сезон" },
  { icon: Shield, t: "Сервис 24/7" },
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-navy-950/60 py-6">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-navy-950 to-transparent"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-navy-950 to-transparent"
      />
      <div className="flex gap-10 animate-marquee whitespace-nowrap">
        {row.map((it, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center gap-3 text-white/55"
          >
            <it.icon size={18} className="text-cyan-accent" />
            <span className="font-display text-base font-medium tracking-wide">
              {it.t}
            </span>
            <span className="ml-10 h-1 w-1 rounded-full bg-white/20" />
          </div>
        ))}
      </div>
    </section>
  );
}
