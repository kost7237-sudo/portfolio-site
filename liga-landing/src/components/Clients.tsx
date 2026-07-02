"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

const cases = [
  {
    client: "Газпром нефть",
    title: "Перевозка бурового оборудования",
    route: "Тюмень — Новый Уренгой",
    weight: "285 тонн",
    description:
      "Перевозка выполнялась в условиях Крайнего Севера с использованием автозимника, специализированной техники и сопровождения на всём маршруте.",
  },
  {
    client: "СИБУР",
    title: "Доставка промышленного модуля",
    route: "Казань — Тобольск",
    weight: "148 тонн",
    description:
      "Маршрут был собран из автомобильного и речного плеча с перегрузкой на терминале и контролем графика в режиме единого окна.",
  },
  {
    client: "Северсталь",
    title: "Проектная перевозка станочного узла",
    route: "Череповец — Норильск",
    weight: "96 тонн",
    description:
      "Команда подготовила спецтранспорт, схему крепления, согласования и сопровождение для доставки на промышленную площадку.",
  },
];

export function Clients() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCase = cases[activeIndex];

  const next = () => setActiveIndex((current) => (current + 1) % cases.length);
  const prev = () => setActiveIndex((current) => (current - 1 + cases.length) % cases.length);

  return (
    <section id="clients" className="relative overflow-hidden bg-[#06143A] py-24 text-white sm:py-28">
      <div className="absolute inset-0 client-grid" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="section-kicker section-kicker-light">Кейсы</span>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">Наши клиенты</h2>
          </div>
          <div className="flex gap-3">
            <button className="slider-button" type="button" onClick={prev} aria-label="Предыдущий кейс">
              <ArrowLeft size={19} />
            </button>
            <button className="slider-button" type="button" onClick={next} aria-label="Следующий кейс">
              <ArrowRight size={19} />
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-5 rounded-[8px] border border-white/12 bg-white/[0.06] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.24)] backdrop-blur-xl lg:grid-cols-[0.78fr_1.6fr] lg:p-5">
          <aside className="rounded-[8px] border border-white/12 bg-[#071B4A]/82 p-6 sm:p-8">
            <div className="inline-flex min-h-16 items-center rounded-[8px] border border-[#3EA1FF]/24 bg-[#041E58] px-5 py-4 text-2xl font-black text-[#68B9FF]">
              {activeCase.client}
            </div>
            <h3 className="mt-9 text-2xl font-black leading-snug">{activeCase.title}</h3>

            <dl className="mt-8 grid gap-5">
              <div>
                <dt className="text-sm font-bold text-[#9BB6E7]">Маршрут</dt>
                <dd className="mt-1 text-lg font-extrabold">{activeCase.route}</dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-[#9BB6E7]">Вес</dt>
                <dd className="mt-1 text-lg font-extrabold">{activeCase.weight}</dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-[#9BB6E7]">Особенности перевозки</dt>
                <dd className="mt-2 text-sm leading-7 text-[#D7E4FF]">{activeCase.description}</dd>
              </div>
            </dl>
          </aside>

          <div className="grid gap-4">
            <CaseVisual variant={activeIndex} />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[0, 1, 2, 3].map((item) => (
                <button
                  key={item}
                  className="thumb-visual"
                  type="button"
                  onClick={() => setActiveIndex(item % cases.length)}
                  aria-label={`Открыть фото ${item + 1}`}
                >
                  <span className={`thumb-scene thumb-scene-${item}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {cases.map((item, index) => (
            <button
              key={item.client}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? "w-8 bg-[#FF3448]" : "w-2 bg-white/32 hover:bg-white/60"
              }`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Перейти к кейсу ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseVisual({ variant }: { variant: number }) {
  return (
    <div className={`case-visual case-visual-${variant}`}>
      <div className="case-skyline" />
      <div className="case-road" />
      <div className="cargo-platform">
        <div className="truck-cab">
          <span />
        </div>
        <div className="truck-trailer" />
        <div className="cargo-module">
          <span className="cargo-ring ring-one" />
          <span className="cargo-ring ring-two" />
          <span className="cargo-ring ring-three" />
        </div>
        <span className="wheel wheel-one" />
        <span className="wheel wheel-two" />
        <span className="wheel wheel-three" />
        <span className="wheel wheel-four" />
      </div>
      <div className="case-hud">
        <span>WINTER ROAD</span>
        <strong>TRACKING ACTIVE</strong>
      </div>
    </div>
  );
}
