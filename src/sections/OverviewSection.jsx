import CardDeal from "../components/CardDeal/CardDeal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { useTranslation } from "../lib/useTranslation.js";

// The card face is drawn twice by the deck (plain, then filled with the light),
// so its colours come from the --deal-* variables it sets, with theme fallbacks.
function PillarContent({ pillar }) {
  return (
    <div
      className="flex h-full flex-col justify-center px-5 py-3.5"
      style={{
        background: "var(--deal-bg, var(--color-stack-surface))",
        color: "var(--deal-ink, var(--color-text-primary))",
        boxShadow: "inset 0 0 0 1px var(--color-border)",
      }}
    >
      <h3 className="eyebrow text-[13px]" style={{ color: "var(--deal-mute, var(--color-text-tertiary))" }}>
        {pillar.title}
      </h3>
      <ul className="mt-2 space-y-1">
        {pillar.items.map(item => (
          <li key={item} className="flex gap-2 text-[13px] font-extralight leading-tight">
            <span
              aria-hidden="true"
              style={{ color: "var(--deal-mute, var(--color-text-tertiary))" }}
            >
              $
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function OverviewSection() {
  const t = useTranslation().overview;

  const CARDS = t.pillars.map(pillar => ({
    label: `${pillar.title} : ${pillar.items.join(", ")}.`,
    content: <PillarContent pillar={pillar} />,
  }));

  return (
    <section id="filiere" className="relative mx-auto max-w-7xl px-6">
      {/* Landing target for the hero CTA: with the deck pinned, the fully dealt
          state is one viewport before the section's end. */}
      <span
        id="filiere-cartes"
        aria-hidden="true"
        className="block scroll-mt-22 lg:absolute lg:top-[calc(100%-100svh)] lg:scroll-mt-0"
      />

      {/* Narrow screens: the same content, plain and unpinned. */}
      <div className="py-20 lg:hidden">
        <SectionHeading label={t.eyebrow} title={t.title} />
        <p className="body-light mt-8 max-w-140">{t.intro}</p>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {t.pillars.map(pillar => (
            <div key={pillar.title} className="grid min-h-47.5 overflow-hidden rounded-[24px]">
              <PillarContent pillar={pillar} />
            </div>
          ))}
        </div>
      </div>

      <CardDeal cards={CARDS} className="hidden lg:block">
        <div className="absolute inset-0 flex">
          <div className="flex w-[46%] flex-col justify-center pr-10 pb-20">
            <SectionHeading label={t.eyebrow} title={t.title} />
            <p className="body-light mt-8 max-w-130">{t.intro}</p>
          </div>
        </div>
      </CardDeal>
    </section>
  );
}
