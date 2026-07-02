import { ArrowRight, CirclePlay, Play, Radar, Route, ShieldCheck } from "lucide-react";

const heroBadges = [
  { icon: Route, label: "Россия и СНГ" },
  { icon: ShieldCheck, label: "Сопровождение 24/7" },
  { icon: Radar, label: "Контроль маршрута" },
];

export function Hero() {
  return (
    <section id="home" className="hero-shell relative isolate min-h-screen overflow-hidden pt-28">
      <div className="pointer-events-none absolute inset-0 hero-grid" />
      <div className="mx-auto grid min-h-[calc(100vh-112px)] max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:px-8 lg:pb-8">
        <div className="relative z-10 max-w-2xl py-12 lg:py-16">
          <div className="mb-6 inline-flex items-center gap-2 rounded-[6px] border border-[#0718A8]/15 bg-white/72 px-3 py-2 text-sm font-bold text-[#0718A8] shadow-[0_12px_36px_rgba(7,24,168,0.08)]">
            <span className="h-2 w-2 rounded-full bg-[#FF3448] shadow-[0_0_18px_rgba(255,52,72,0.85)]" />
            Негабаритные и проектные перевозки
          </div>

          <h1 className="max-w-2xl text-4xl font-black leading-[1.08] text-[#06143A] sm:text-5xl lg:text-6xl">
            Логистические решения для сложных и нестандартных задач
          </h1>
          <p className="mt-5 max-w-xl text-xl font-bold leading-8 text-[#0718A8]">
            Перевозка негабаритных и тяжеловесных грузов по России
          </p>
          <p className="mt-5 max-w-xl text-base leading-8 text-[#3B4B73] sm:text-lg">
            Надёжные перевозки по всей России в любых условиях — от стандартных маршрутов до
            сложных проектов в труднодоступных регионах.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contacts"
              className="inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#0718A8] px-6 py-4 text-base font-extrabold text-white shadow-[0_18px_42px_rgba(7,24,168,0.28)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0B2CE8] hover:shadow-[0_20px_52px_rgba(7,24,168,0.38)]"
            >
              Оставить заявку
              <ArrowRight size={18} strokeWidth={2.4} />
            </a>
            <a
              href="#clients"
              className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#0718A8]/18 bg-white/78 px-6 py-4 text-base font-extrabold text-[#06143A] shadow-[0_16px_38px_rgba(6,20,58,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0718A8]/42 hover:text-[#0718A8]"
            >
              <CirclePlay size={19} strokeWidth={2.2} />
              Смотреть видео
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {heroBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.label}
                  className="rounded-[8px] border border-[#0718A8]/10 bg-white/68 p-4 shadow-[0_16px_34px_rgba(7,24,168,0.08)] backdrop-blur"
                >
                  <Icon className="mb-3 text-[#0718A8]" size={22} strokeWidth={1.9} />
                  <div className="text-sm font-extrabold text-[#06143A]">{badge.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 flex min-h-[480px] items-center justify-center lg:min-h-[690px]">
          <DigitalPlanet />
        </div>
      </div>
    </section>
  );
}

function DigitalPlanet() {
  return (
    <div className="planet-stage" aria-label="Цифровая планета с логистическими маршрутами">
      <div className="planet-orbit orbit-one" />
      <div className="planet-orbit orbit-two" />
      <div className="planet-core">
        <svg className="planet-lines" viewBox="0 0 620 620" fill="none" aria-hidden="true">
          <path
            className="route-blue"
            d="M74 343C158 209 290 176 497 214"
            pathLength="1"
          />
          <path
            className="route-red"
            d="M118 257C212 338 334 380 546 326"
            pathLength="1"
          />
          <path
            className="route-cyan"
            d="M174 461C255 314 377 270 563 148"
            pathLength="1"
          />
          <path
            className="route-red route-delay"
            d="M68 426C180 479 350 508 526 454"
            pathLength="1"
          />
        </svg>
        <span className="route-node node-a" />
        <span className="route-node node-b" />
        <span className="route-node node-c" />
        <span className="route-node node-d" />
        <span className="route-node node-e" />
      </div>

      <button className="planet-play" type="button" aria-label="Смотреть видео">
        <Play size={30} fill="currentColor" strokeWidth={1.2} />
      </button>

      <div className="hud-panel hud-left">
        <span>ROUTE 08</span>
        <strong>17 420 км</strong>
        <i />
      </div>
      <div className="hud-panel hud-right">
        <span>CARGO MASS</span>
        <strong>285 т</strong>
        <i />
      </div>
      <div className="hud-panel hud-bottom">
        <span>NORTH WINDOW</span>
        <strong>04:18</strong>
        <i />
      </div>
    </div>
  );
}
