import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-[#06143A] py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <Logo variant="light" />
          <p className="text-sm text-[#B9C8EA]">© 2024 Лига Логистик. Все права защищены.</p>
        </div>
        <a
          className="text-sm font-semibold text-[#B9C8EA] transition-colors hover:text-white"
          href="#contacts"
        >
          Политика конфиденциальности
        </a>
      </div>
    </footer>
  );
}
