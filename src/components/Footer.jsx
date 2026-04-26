import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-navy-950 py-12">
      <div className="container-x grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-md text-sm text-white/60">
            Автономное теплоснабжение на сжиженном газе. Проектирование,
            поставка, монтаж, сервис 24/7. Решения для государства, ЖКХ,
            застройщиков и промышленности.
          </p>
        </div>
        <div>
          <div className="mb-3 text-xs uppercase tracking-wider text-white/45">
            Навигация
          </div>
          <ul className="space-y-2 text-sm text-white/75">
            <li><a href="#about" className="hover:text-cyan-accent">О компании</a></li>
            <li><a href="#solution" className="hover:text-cyan-accent">Решение</a></li>
            <li><a href="#projects" className="hover:text-cyan-accent">Кейсы</a></li>
            <li><a href="#documents" className="hover:text-cyan-accent">Документы</a></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs uppercase tracking-wider text-white/45">
            Контакты
          </div>
          <ul className="space-y-2 text-sm text-white/75">
            <li>+996 (778) 777 797</li>
            <li>+996 (552) 160 565</li>
            <li>alenin@lpgm.ru · team-a@inbox.ru</li>
            <li>Бишкек, Кыргызстан</li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
        <div>© {new Date().getFullYear()} LPG Management. Все права защищены.</div>
        <div>Газ без трубы · Чистое тепло · Сервис 24/7</div>
      </div>
    </footer>
  );
}
