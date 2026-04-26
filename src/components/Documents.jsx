import { FileText, Download } from "lucide-react";

const docs = [
  { name: "Корпоративная презентация", size: "PDF · 2.4 МБ" },
  { name: "Лицензии и сертификаты", size: "PDF · 1.1 МБ" },
  { name: "Технические схемы (LPG → NG)", size: "PDF · 3.8 МБ" },
  { name: "Сравнение ЦТС и LPG", size: "PDF · 0.9 МБ" },
];

export default function Documents() {
  return (
    <section id="documents" className="relative overflow-hidden bg-section-dark py-24">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/95 to-navy-950" />
      </div>
      <div className="container-x relative">
        <div className="max-w-3xl">
          <span className="pill mb-5">Документы</span>
          <h2 className="h-display text-4xl sm:text-5xl font-bold text-white">
            Материалы для оценки и согласования
          </h2>
          <p className="mt-5 text-white/75">
            Презентации, лицензии, технические материалы — всё необходимое для
            проектных команд и закупочных подразделений.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {docs.map((d, i) => (
            <a
              key={i}
              href="#"
              className="card group flex items-center justify-between gap-5 p-5 transition hover:border-cyan-accent/40 hover:bg-white/[0.07]"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-accent/15 text-cyan-accent">
                  <FileText size={20} />
                </div>
                <div>
                  <div className="font-display font-semibold text-white">
                    {d.name}
                  </div>
                  <div className="text-xs text-white/55">{d.size}</div>
                </div>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition group-hover:border-cyan-accent group-hover:text-cyan-accent">
                <Download size={16} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
