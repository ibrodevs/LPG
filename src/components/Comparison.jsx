import { motion } from "framer-motion";

const rows = [
  {
    metric: "Выбросы CO₂",
    coal: "Высокие",
    oil: "Высокие",
    ng: "Низкие",
    lpg: "Низкие",
    hi: "lpg",
  },
  {
    metric: "PM2.5 / сажа",
    coal: "Очень высокие",
    oil: "Высокие",
    ng: "≈ 0",
    lpg: "≈ 0",
    hi: "lpg",
  },
  {
    metric: "Автономность",
    coal: "Средняя",
    oil: "Средняя",
    ng: "Низкая (труба)",
    lpg: "Высокая",
    hi: "lpg",
  },
  {
    metric: "Скорость внедрения",
    coal: "—",
    oil: "—",
    ng: "Годы",
    lpg: "1 сезон",
    hi: "lpg",
  },
  {
    metric: "Зависимость от импорта",
    coal: "Низкая",
    oil: "Средняя",
    ng: "Высокая",
    lpg: "Средняя",
    hi: "lpg",
  },
  {
    metric: "Резерв топлива",
    coal: "Склад",
    oil: "Цистерны",
    ng: "Нет",
    lpg: "10–15 дней",
    hi: "lpg",
  },
];

const Cell = ({ value, highlight }) => (
  <td
    className={`px-4 py-4 text-sm ${
      highlight
        ? "font-semibold text-cyan-accent"
        : "text-white/75"
    }`}
  >
    {value}
  </td>
);

export default function Comparison() {
  return (
    <section className="relative overflow-hidden bg-section-dark py-24">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/95 to-navy-950" />
      </div>
      <div className="container-x relative">
        <div className="max-w-3xl">
          <span className="pill mb-5">Почему LPG</span>
          <h2 className="h-display text-4xl sm:text-5xl font-bold text-white">
            LPG в сравнении с альтернативами
          </h2>
          <p className="mt-5 text-white/75">
            Прямое сравнение по ключевым показателям, важным для государственных
            заказчиков, застройщиков и промышленных объектов.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/55">
                  <th className="px-4 py-4 font-medium">Показатель</th>
                  <th className="px-4 py-4 font-medium">Уголь</th>
                  <th className="px-4 py-4 font-medium">Мазут</th>
                  <th className="px-4 py-4 font-medium">Природный газ</th>
                  <th className="px-4 py-4 font-medium text-cyan-accent">LPG / СУГ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {rows.map((r, i) => (
                  <tr key={i} className="hover:bg-white/[0.03]">
                    <td className="px-4 py-4 text-sm font-medium text-white">
                      {r.metric}
                    </td>
                    <Cell value={r.coal} />
                    <Cell value={r.oil} />
                    <Cell value={r.ng} />
                    <Cell value={r.lpg} highlight />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
