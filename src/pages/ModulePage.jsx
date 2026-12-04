import TechHeading from "../components/TechHeading.jsx";
import { FEATURED_MODULES } from "../data/modules.js";
import { getPoster } from "../lib/poster.js";
import { linkProps } from "../router.js";

// Les titres passent par un canvas qui rétrécit pour tenir sur une ligne : on
// coupe les noms longs en deux pour qu'ils restent grands sur mobile.
const splitTitle = name => {
  if (name.length <= 26) return name;
  const words = name.split(" ");
  let best = name;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i += 1) {
    const head = words.slice(0, i).join(" ");
    const tail = words.slice(i).join(" ");
    const diff = Math.abs(head.length - tail.length);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = `${head}\n${tail}`;
    }
  }
  return best;
};

export default function ModulePage({ module }) {
  if (!module) {
    return (
      <section className="mx-auto max-w-[1280px] px-6 pt-36 pb-24 md:pt-44">
        <p className="eyebrow">Module introuvable</p>
        <TechHeading
          as="h1"
          text={"Ce module n’existe pas."}
          size="clamp(2rem, 4.6vw, 3.4rem)"
          className="mt-6 max-w-[760px] text-bone"
        />
        <a className="ghost-link mt-10 inline-flex" {...linkProps("/#modules")}>
          ← Retour aux modules
        </a>
      </section>
    );
  }

  const position = FEATURED_MODULES.findIndex(item => item.slug === module.slug);
  const next = FEATURED_MODULES[(position + 1) % FEATURED_MODULES.length];
  const poster = getPoster(module, position);

  return (
    <article className="mx-auto max-w-[1280px] px-6 pt-32 pb-24 md:pt-40">
      <a className="ghost-link" {...linkProps("/#modules")}>
        ← Modules à la une
      </a>

      <p className="eyebrow mt-12">
        {module.code} · {module.semester}
      </p>
      <TechHeading
        as="h1"
        text={splitTitle(module.name)}
        size="clamp(1.9rem, 4.4vw, 3.6rem)"
        className="mt-6 max-w-[900px] text-bone"
      />
      <p className="body-light mt-8 max-w-[560px]">{module.description}</p>

      <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_0.7fr] lg:gap-20">
        <div>
          <h2 className="eyebrow text-ash">Au programme</h2>
          <ul className="mt-6">
            {module.topics.map(topic => (
              <li
                key={topic}
                className="flex gap-3 border-t border-white/10 py-4 text-[16px] font-extralight text-mist last:border-b"
              >
                <span aria-hidden="true" className="text-iris">
                  &gt;
                </span>
                {topic}
              </li>
            ))}
          </ul>

          <a className="pill mt-10" {...linkProps("/#formation")}>
            Voir les six semestres
          </a>
        </div>

        <figure>
          {poster ? (
            <img src={poster} alt="" className="w-full rounded-[24px] border border-white/10" />
          ) : (
            <div
              aria-hidden="true"
              className="flex aspect-[3/4] items-center justify-center rounded-[24px] border border-white/10 px-6 text-center text-[22px] text-mist"
            >
              {module.name}
            </div>
          )}
          <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
            {module.code} · {poster ? "poster généré" : "aperçu simplifié"}
          </figcaption>
        </figure>
      </div>

      <div className="mt-20 border-t border-white/10 pt-6">
        <p className="eyebrow text-ash">Module suivant</p>
        <a
          className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[22px] font-normal tracking-[-0.02em] text-white transition-colors hover:text-saffron"
          {...linkProps(`/modules/${next.slug}`)}
        >
          {next.name}
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
            {next.semester}
          </span>
        </a>
      </div>
    </article>
  );
}
