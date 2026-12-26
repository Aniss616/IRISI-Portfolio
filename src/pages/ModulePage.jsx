import TechHeading from "../components/TechHeading.jsx";
import ModuleQuizCard from "../components/ModuleQuiz/ModuleQuizCard.jsx";
import { FEATURED_MODULES, localizeModule } from "../data/modules.js";
import { getModuleQuiz } from "../data/moduleQuizzes.js";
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
  const quiz = getModuleQuiz(module.slug, lang);

<<<<<<< HEAD
  return (
    <article className="module-reveal mx-auto flex min-h-dvh max-w-[1280px] flex-col px-6 pt-24 pb-12">
=======
  // The module summary fills the first screen; the quiz follows in normal
  // document flow so all questions remain reachable on short screens.
  return (
    <article className="module-reveal mx-auto flex min-h-dvh max-w-[1280px] flex-col px-6 pt-24 pb-5 md:pb-7">
>>>>>>> feature/issues-12-14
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
        size="clamp(1.8rem, 4vw, 3.4rem)"
        className="mt-5 max-w-[900px] text-bone"
      />
      <p className="body-light mt-3 max-w-[560px] max-sm:text-[15px]">
        {module.description}
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.6fr] lg:gap-16">
        <div className="flex flex-col">
          <h2 className="eyebrow text-ash">{t.syllabus}</h2>
          <ul className="mt-3 flex flex-col">
            {module.topics.map(topic => (
              <li
                key={topic}
                className="flex gap-3 border-t border-bone/10 py-3 text-[16px] font-extralight text-mist last:border-b sm:py-3.5"
              >
                <span aria-hidden="true" className="text-iris">
                  &gt;
                </span>
                {topic}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a className="pill" {...linkProps("/#formation")}>
              {t.seeSemesters}
            </a>
            {quiz ? <ModuleQuizCard quiz={quiz} t={t} /> : null}
          </div>
        </div>

        <figure className="hidden flex-col lg:flex">
          <div className="flex items-start">
            {poster ? (
              <img
                src={poster}
                alt=""
                className="max-h-[450px] w-auto max-w-full rounded-[24px] border border-bone/10"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-[450px] w-full items-center justify-center rounded-[24px] border border-bone/10 px-6 text-center text-[22px] text-mist"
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

      <div className="mt-12 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-bone/10 pt-6">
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
