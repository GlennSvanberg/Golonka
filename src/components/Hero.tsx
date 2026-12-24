import { recipeMeta } from '../data/recipe'

export function Hero() {
  return (
    <header className="overflow-hidden rounded-[28px] border border-hairline bg-card shadow-[0_18px_50px_rgba(31,23,18,0.08)]">
      <div className="relative min-h-[240px] hero-fallback sm:min-h-[280px]">
        {__HAS_HERO_IMAGE__ ? (
          <img
            src="/images/golonka-hero.webp"
            alt="Klassisk polsk golonka med mörk ölglaze"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1f1712]/78 via-[#1f1712]/28 to-transparent" />
        <div className="relative flex min-h-[240px] flex-col justify-end gap-3 p-5 sm:min-h-[280px] sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#faf6f0]/92 px-3 py-1 text-xs font-semibold tracking-wide text-crust">
              Utan senap
            </span>
            <span className="rounded-full bg-[#1f1712]/35 px-3 py-1 text-xs font-medium text-[#faf6f0]">
              Polsk husmanskost
            </span>
          </div>
          <h1 className="font-display text-[2.15rem] leading-[1.05] font-semibold text-[#faf6f0] sm:text-5xl">
            {recipeMeta.title}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[#faf6f0]/90 sm:text-lg">
            {recipeMeta.subtitle}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-4 sm:p-5">
        {recipeMeta.times.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-hairline bg-parchment px-3 py-3"
          >
            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              {item.label}
            </p>
            <p className="mt-1 text-sm font-semibold text-ink tabular-nums">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </header>
  )
}
