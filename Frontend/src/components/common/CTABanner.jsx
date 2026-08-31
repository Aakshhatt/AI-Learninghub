export default function CTABanner({
  eyebrow = "READY TO START?",
  title,
  subtitle,
  buttonText = "Get Started",
  onClick,
}) {
  return (
    <div className="premium-card relative overflow-hidden rounded-3xl px-8 py-10 md:px-12 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

      <div className="decor-glow absolute -top-1/3 right-[-8%] w-[420px] h-[420px] bg-brand-blue/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="decor-glow absolute -bottom-1/3 left-[-5%] w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="relative z-10 max-w-xl">
        <span className="block text-brand-blue font-bold text-xs tracking-widest uppercase mb-2">
          {eyebrow}
        </span>
        <h2 className="text-2xl md:text-4xl font-extrabold text-white leading-tight mb-3">
          {title}
        </h2>
        {subtitle && (
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      <button
        onClick={onClick}
        className="relative z-10 whitespace-nowrap px-7 py-3.5 rounded-full font-medium inline-flex items-center justify-center transition-all duration-200 hover:brightness-110 shadow-lg shadow-blue-500/20 bg-gradient-to-r from-brand-blue to-purple-500 text-white"
      >
        {buttonText}
        <span className="ml-2">→</span>
      </button>

    </div>
  );
}