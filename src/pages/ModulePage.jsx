import TechHeading from "../components/TechHeading.jsx";
import { FEATURED_MODULES, localizeModule } from "../data/modules.js";
import { getPoster } from "../lib/poster.js";
import { linkProps } from "../router.js";
import { useLang } from "../lib/useLang.js";
import { useTranslation } from "../lib/useTranslation.js";
import ModuleQuiz from "../components/ModuleQuiz.jsx";
import { getModuleQuestions } from "../data/moduleQuizzes.js";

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
  const { lang } = useLang();
  const t = useTranslation().modulePage;

  if (!module) {
    return (
      <section className="mx-auto max-w-[1280px] px-6 pt-36 pb-24 md:pt-44">
        <p className="eyebrow">{t.notFoundEyebrow}</p>
        <TechHeading
          as="h1"
          text={t.notFoundTitle}
          size="clamp(2rem, 4.6vw, 3.4rem)"
          className="mt-6 max-w-[760px] text-bone"
        />
        <a className="ghost-link mt-10 inline-flex" {...linkProps("/#modules")}>
          {t.backToModules}
        </a>
      </section>
    );
  }

  const position = FEATURED_MODULES.findIndex(item => item.slug === module.slug);
  const next = localizeModule(FEATURED_MODULES[(position + 1) % FEATURED_MODULES.length], lang);
  const poster = getPoster(module, position, { cta: false });

  // The module summary fills the first screen; the quiz follows in normal
  // document flow so all questions remain reachable on short screens.
  return (
    <article className="module-reveal mx-auto flex min-h-dvh max-w-[1280px] flex-col px-6 pt-24 pb-5 md:pb-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <a className="ghost-link" {...linkProps("/#modules")}>
          {t.featuredLink}
        </a>
        <p className="eyebrow">
          {module.code} · {module.semester}
        </p>
      </div>

      <TechHeading
        as="h1"
        text={splitTitle(module.name)}
        size="clamp(1.9rem, 4.4vw, 3.6rem)"
        className="mt-5 max-w-[900px] text-bone"
      />
      <p className="body-light mt-3 max-w-[560px] max-sm:text-[15px]">
        {module.description}
      </p>

      <div className="mt-5 grid min-h-0 flex-1 gap-8 sm:mt-6 lg:grid-cols-[1fr_0.6fr] lg:gap-16">
        <div className="flex min-h-0 flex-col">
          <h2 className="eyebrow text-ash">{t.syllabus}</h2>
          <ul className="mt-2 flex min-h-0 flex-1 flex-col justify-center">
            {module.topics.map(topic => (
              <li
                key={topic}
                className="flex gap-3 border-t border-bone/10 py-2.5 text-[16px] font-extralight text-mist last:border-b sm:py-3"
              >
                <span aria-hidden="true" className="text-iris">
                  &gt;
                </span>
                {topic}
              </li>
            ))}
          </ul>

          <a className="pill mt-4 self-start" {...linkProps("/#formation")}>
            {t.seeSemesters}
          </a>
        </div>

        <figure className="hidden min-h-0 flex-col lg:flex [@media(max-height:700px)]:hidden">
          <div className="flex min-h-0 flex-1 items-start">
            {poster ? (
              <img
                src={poster}
                alt=""
                className="max-h-full w-auto max-w-full rounded-[24px] border border-bone/10"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-full w-full items-center justify-center rounded-[24px] border border-bone/10 px-6 text-center text-[22px] text-mist"
              >
                {module.name}
              </div>
            )}
          </div>
          <figcaption className="mt-3 shrink-0 font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
            {module.code} · {poster ? t.posterGenerated : t.simplifiedPreview}
          </figcaption>
        </figure>
      </div>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-bone/10 pt-4">
        <p className="eyebrow text-ash">{t.nextModule}</p>
        <a
          className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[20px] font-normal tracking-[-0.02em] text-bone transition-colors hover:text-saffron"
          {...linkProps(`/modules/${next.slug}`)}
        >
          {next.name}
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
            {next.semester}
          </span>
        </a>
      </div>

      <ModuleQuiz key={module.slug} questions={getModuleQuestions(module, lang)} lang={lang} />
    </article>
  );
}
