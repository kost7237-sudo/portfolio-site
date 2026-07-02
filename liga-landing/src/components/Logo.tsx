type LogoProps = {
  variant?: "light" | "dark";
};

export function Logo({ variant = "dark" }: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#0718A8]";

  return (
    <a href="#home" className="group inline-flex items-center gap-2" aria-label="ЛИГА">
      <span className="relative flex h-7 w-5 items-center justify-center">
        <span className="absolute h-1.5 w-5 -rotate-[28deg] rounded-full bg-[#FF3448] transition-transform duration-300 group-hover:translate-x-1" />
      </span>
      <span
        className={`${textColor} text-[28px] font-black italic leading-none`}
        style={{ letterSpacing: 0 }}
      >
        ЛИГА
      </span>
    </a>
  );
}
