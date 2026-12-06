import CardDeal from "../components/CardDeal/CardDeal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { PILLARS } from "../data/program.js";

const TITLE = "Former des ingénieurs\nqui relient les systèmes\naux usages.";

const INTRO =
  "Le programme IRISI forme des ingénieurs spécialisés dans les réseaux informatiques et les " +
  "systèmes d’information : concevoir et administrer des infrastructures complexes, maîtriser " +
  "les technologies de pointe — réseaux, bases de données, cloud, middleware — et piloter des " +
  "projets en méthodes agiles et DevOps.";

// The card face is drawn twice by the deck (plain, then filled with the light),
// so its colours come from the --deal-* variables it sets, with theme fallbacks.
function PillarContent({ pillar }) {
  return (
    <div
      className="flex h-full flex-col justify-center p-5"
      style={{
        background: "var(--deal-bg, var(--color-stack-surface))",
        color: "var(--deal-ink, var(--color-text-primary))",
        boxShadow: "inset 0 0 0 1px var(--color-border)",
      }}
    >
      <h3 className="eyebrow" style={{ color: "var(--deal-mute, var(--color-text-tertiary))" }}>
        {pillar.title}
      </h3>
      <ul className="mt-3 space-y-1.5">
        {pillar.items.map(item => (
          <li key={item} className="flex gap-2 text-[14px] font-extralight leading-snug">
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

const CARDS = PILLARS.map(pillar => ({
  label: `${pillar.title} : ${pillar.items.join(", ")}.`,
  content: <PillarContent pillar={pillar} />,
}));

export default function OverviewSection() {
  return (
    <section id="filiere" className="relative mx-auto max-w-[1280px] px-6">
      {/* Landing target for the hero CTA: with the deck pinned, the fully dealt
          state is one viewport before the section's end. */}
      <span
        id="filiere-cartes"
        aria-hidden="true"
        className="block scroll-mt-[88px] lg:absolute lg:top-[calc(100%-100svh)] lg:scroll-mt-0"
      />

      {/* Narrow screens: the same content, plain and unpinned. */}
      <div className="py-20 lg:hidden">
        <SectionHeading label="La filière en bref" title={TITLE} />
        <p className="body-light mt-8 max-w-[560px]">{INTRO}</p>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {PILLARS.map(pillar => (
            <div key={pillar.title} className="grid min-h-[190px] overflow-hidden rounded-[24px]">
              <PillarContent pillar={pillar} />
            </div>
          ))}
        </div>
      </div>

      <CardDeal cards={CARDS} className="hidden lg:block">
        <div className="absolute inset-0 flex">
          <div className="flex w-[46%] flex-col justify-center pr-10 pb-20">
            <SectionHeading label="La filière en bref" title={TITLE} />
            <p className="body-light mt-8 max-w-[520px]">{INTRO}</p>
          </div>
        </div>
      </CardDeal>
    </section>
  );
}
