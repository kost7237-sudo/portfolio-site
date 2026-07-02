import {
  ArrowUpRight,
  Boxes,
  Construction,
  Container,
  Factory,
  Forklift,
  Plane,
  ShieldAlert,
  Ship,
  Truck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const services: Service[] = [
  {
    title: "Отдельным транспортом любой тоннажности",
    description:
      "Организуем перевозку грузов отдельным транспортом с подбором техники под требования проекта и особенности маршрута.",
    icon: Truck,
  },
  {
    title: "Сборные перевозки",
    description:
      "Выполняем доставку сборных грузов с оптимизацией сроков и стоимости перевозки.",
    icon: Boxes,
  },
  {
    title: "Перегон спецтехники",
    description: "Организуем перегон специализированной техники по всей территории России.",
    icon: Construction,
  },
  {
    title: "Мультимодальные перевозки",
    description:
      "Разрабатываем мультимодальные схемы доставки с использованием автомобильного, речного и авиационного транспорта.",
    icon: Ship,
  },
  {
    title: "Негабаритные и тяжеловесные перевозки",
    description: "Осуществляем перевозку негабаритных и тяжеловесных грузов любой сложности.",
    icon: Container,
  },
  {
    title: "Опасные грузы",
    description:
      "Обеспечиваем перевозку опасных грузов любой категории с соблюдением требований безопасности, нормативной документации и отраслевых стандартов.",
    icon: ShieldAlert,
  },
  {
    title: "Работа в труднодоступных регионах",
    description:
      "Выполняем доставку грузов в удалённые и сложнодоступные районы России, включая северные территории, автозимники любой протяженности и сложности и промышленные объекты.",
    icon: Factory,
  },
  {
    title: "Перегрузка, хранение и погрузочно-разгрузочные работы",
    description:
      "Организовываем перегрузку, временное хранение и погрузочно-разгрузочные работы с учетом особенностей груза, требований безопасности и условий площадки.",
    icon: Forklift,
  },
  {
    title: "Авиационная доставка",
    description:
      "Организуем срочную авиационную доставку грузов и персонала для проектов с ограниченными сроками реализации и сложной транспортной доступностью.",
    icon: Plane,
  },
];

export function Services() {
  return (
    <section id="directions" className="relative overflow-hidden bg-[#F4F8FF] py-24 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0718A8]/20 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="section-kicker">Направления</span>
          <h2 className="mt-4 text-3xl font-black leading-tight text-[#06143A] sm:text-5xl">
            Направления деятельности
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#536486] sm:text-lg">
            Закрываем полный цикл логистики: от подбора транспорта до сопровождения сложных
            маршрутов.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="service-card group">
                <div className="flex h-13 w-13 items-center justify-center rounded-[8px] border border-[#9BC4FF]/70 bg-[#F7FBFF] text-[#0718A8] transition-all duration-300 group-hover:border-[#0718A8]/40 group-hover:bg-white">
                  <Icon size={28} strokeWidth={1.55} />
                </div>
                <h3 className="mt-8 text-xl font-black leading-snug text-[#06143A]">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#596985]">{service.description}</p>
                <span className="mt-7 inline-flex h-10 w-10 items-center justify-center self-end rounded-[6px] border border-[#0718A8]/12 text-[#FF3448] transition-all duration-300 group-hover:border-[#FF3448]/35 group-hover:bg-[#FF3448] group-hover:text-white">
                  <ArrowUpRight size={18} strokeWidth={2.2} />
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
