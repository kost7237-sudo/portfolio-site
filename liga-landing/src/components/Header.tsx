import { ArrowRight, Menu } from "lucide-react";
import { Logo } from "./Logo";

const navItems = [
  { label: "Направления", href: "#directions" },
  { label: "Клиенты", href: "#clients" },
  { label: "Компания", href: "#contacts" },
  { label: "Контакты", href: "#contacts" },
];

export function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-[8px] border border-white/70 bg-white/82 px-4 py-3 shadow-[0_18px_50px_rgba(6,20,58,0.08)] backdrop-blur-xl">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              key={item.href + item.label}
              href={item.href}
              className="nav-link text-sm font-semibold text-[#06143A] transition-colors hover:text-[#0718A8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contacts"
            className="hidden items-center gap-2 rounded-[6px] border border-[#0718A8]/20 bg-[#0718A8] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(7,24,168,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B2CE8] hover:shadow-[0_14px_38px_rgba(7,24,168,0.3)] sm:inline-flex"
          >
            Оставить заявку
            <ArrowRight size={16} strokeWidth={2.2} />
          </a>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#0718A8]/15 text-[#0718A8] lg:hidden"
            type="button"
            aria-label="Открыть меню"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
