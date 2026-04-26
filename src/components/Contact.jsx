import { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    e.currentTarget.reset();
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10 bg-section-dark" />
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/90 to-navy-950" />
      </div>
      <div className="glow-orb left-10 top-10 h-72 w-72 bg-cyan-accent/30" />
      <div className="glow-orb right-0 bottom-0 h-96 w-96 bg-brand-deep/40" />

      <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="pill mb-5">Связаться с нами</span>
          <h2 className="h-display text-4xl sm:text-5xl font-bold text-white">
            Получите коммерческое предложение
          </h2>
          <p className="mt-5 max-w-lg text-white/75">
            Опишите задачу — наш инженер подготовит расчёт мощности, бюджета и
            сроков под объект. Стандартный ответ — в течение 1 рабочего дня.
          </p>

          <div className="mt-10 space-y-4">
            {[
              { icon: Phone, label: "+996 (778) 777 797", sub: "Жумабеков Тимур Жумабекович" },
              { icon: Phone, label: "+996 (552) 160 565", sub: "Аленин Сергей Витальевич" },
              { icon: Mail, label: "alenin@lpgm.ru · team-a@inbox.ru", sub: "Коммерческие запросы" },
              { icon: MapPin, label: "Бишкек, Кыргызстан", sub: "Офис и сервисный центр" },
            ].map((c, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-accent/15 text-cyan-accent">
                  <c.icon size={20} />
                </div>
                <div>
                  <div className="font-medium text-white">{c.label}</div>
                  <div className="text-xs text-white/55">{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="card relative overflow-hidden p-7 lg:p-9"
        >
          <div className="space-y-4">
            <Field name="name" label="Имя" placeholder="Иван Иванов" />
            <Field name="company" label="Компания" placeholder="ОсОО «Строй»" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field name="phone" label="Телефон" placeholder="+996" type="tel" />
              <Field name="email" label="Email" placeholder="you@company.kg" type="email" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-wider text-white/55">
                Комментарий
              </label>
              <textarea
                name="comment"
                rows={4}
                placeholder="Объект, ориентировочная мощность, сроки..."
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-cyan-accent/60"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary mt-6 w-full">
            {sent ? (
              <>
                <CheckCircle2 size={16} /> Заявка отправлена
              </>
            ) : (
              <>
                Отправить заявку <Send size={16} />
              </>
            )}
          </button>
          <p className="mt-3 text-xs text-white/45">
            Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({ name, label, placeholder, type = "text" }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs uppercase tracking-wider text-white/55">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-cyan-accent/60"
      />
    </div>
  );
}
