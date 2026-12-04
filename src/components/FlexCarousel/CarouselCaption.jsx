function Digits({ value }) {
  return (
    <span className="inline-flex">
      {String(value)
        .padStart(2, '0')
        .split('')
        .map((digit, index) => (
          <span key={index} className="inline-block h-[1em] overflow-hidden">
            <span
              className="flex flex-col transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ transform: `translateY(${-Number(digit) * 10}%)` }}
            >
              {'0123456789'.split('').map(number => (
                <span key={number} className="h-[1em]">
                  {number}
                </span>
              ))}
            </span>
          </span>
        ))}
    </span>
  );
}

export default function CarouselCaption({ current, active, count, focusOpen }) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[calc(50%_+_var(--flex-carousel-half)_*_var(--flex-carousel-lift,1)_+_22px)] flex flex-col items-center gap-1.5 px-4 text-center animate-[flex-carousel-reveal_900ms_ease_both] motion-reduce:animate-none"
      aria-hidden="true"
    >
      <span
        key={active}
        className="flex max-w-full flex-col items-center text-[15px] font-medium leading-[1.35] animate-[flex-carousel-title_520ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
      >
        {current.title || current.alt}
        {current.subtitle && <span className="font-normal opacity-60">{current.subtitle}</span>}
      </span>
      <span
        className="inline-flex items-center gap-[3px] text-[12px] leading-none tabular-nums opacity-50 transition-opacity duration-[400ms] data-[hidden]:opacity-0"
        data-hidden={focusOpen ? '' : undefined}
      >
        <Digits value={active + 1} />
        <span className="opacity-60">/</span>
        <span>{String(count).padStart(2, '0')}</span>
      </span>
    </div>
  );
}
