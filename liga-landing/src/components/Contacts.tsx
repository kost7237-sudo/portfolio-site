import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

const details = [
  { label: "Телефон", value: "+7 (999) 123-45-67", icon: Phone },
  { label: "Почта", value: "info@liga-logistics.ru", icon: Mail },
  { label: "Адрес", value: "г. Москва, ул. Логистическая, д. 1, офис 315", icon: MapPin },
];

const requisites = [
  "ООО «ЛИГА ЛОГИСТИК»",
  "ИНН 7723456789",
  "КПП 772301001",
  "ОГРН 1234567890123",
  "р/с 40702810900000012345",
  "в ПАО Сбербанк г. Москва",
  "к/с 30101810400000000225",
  "БИК 044525225",
];

export function Contacts() {
  return (
    <section id="contacts" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-kicker">Связь</span>
          <h2 className="mt-4 text-3xl font-black leading-tight text-[#06143A] sm:text-5xl">
            Контакты
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.08fr_1fr]">
          <div className="contact-panel">
            <h3 className="text-xl font-black text-[#06143A]">Контактные данные</h3>
            <div className="mt-8 grid gap-6">
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-[#F4F8FF] text-[#0718A8]">
                      <Icon size={21} strokeWidth={1.8} />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[#697897]">{item.label}</div>
                      <div className="mt-1 font-extrabold leading-6 text-[#06143A]">{item.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex gap-3">
              <a className="messenger messenger-whatsapp" href="#" aria-label="WhatsApp">
                <MessageCircle size={21} />
              </a>
              <a className="messenger messenger-telegram" href="#" aria-label="Telegram">
                <Send size={20} />
              </a>
              <a className="messenger messenger-viber" href="#" aria-label="Viber">
                <Phone size={20} />
              </a>
            </div>
          </div>

          <div className="contact-panel contact-form-panel">
            <h3 className="text-xl font-black text-[#06143A]">Обратный звонок</h3>
            <form className="mt-7 grid gap-4">
              <label className="sr-only" htmlFor="name">
                Ваше имя
              </label>
              <input id="name" className="form-input" type="text" placeholder="Ваше имя" />
              <label className="sr-only" htmlFor="contact">
                Телефон или e-mail
              </label>
              <input
                id="contact"
                className="form-input"
                type="text"
                placeholder="Телефон или e-mail"
              />
              <button className="primary-submit" type="button">
                Перезвоните мне
              </button>
            </form>
            <p className="mt-4 text-xs leading-5 text-[#77849E]">
              Нажимая на кнопку, вы соглашаетесь с политикой конфиденциальности.
            </p>
          </div>

          <div className="contact-panel">
            <h3 className="text-xl font-black text-[#06143A]">Реквизиты</h3>
            <ul className="mt-7 grid gap-2 text-sm font-semibold leading-6 text-[#3B4B73]">
              {requisites.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
