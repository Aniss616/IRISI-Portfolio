import { useEffect, useRef, useState } from "react";
import GradientASCII from "./components/GradientASCII.jsx";
import TechHeading from "./components/TechHeading.jsx";
import OrientationQuiz from "./components/OrientationQuiz.jsx";
import ModulesSection from "./components/ModulesSection.jsx";
import SectionHeading from "./components/SectionHeading.jsx";
import ModulePage from "./pages/ModulePage.jsx";
import { ADMISSIONS, CAREERS, FACTS, FAQ, PILLARS, SEMESTERS } from "./data/program.js";
import { findModule } from "./data/modules.js";
import { usePath, linkProps } from "./router.js";

const NAV_ITEMS = [
  { id: "filiere", label: "La filière" },
  { id: "formation", label: "Formation" },
  { id: "modules", label: "Modules" },
  { id: "metiers", label: "Métiers" },
  { id: "orientation", label: "Orientation" },
  { id: "admission", label: "Admission" },
];

// Un seul canvas WebGL plein écran : on réduit la résolution sur les appareils
// tactiles (souvent à DPR 3) et on laisse l'attribut absent ailleurs.
const coarsePointer =
  typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const { id } of NAV_ITEMS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

function Logo({ internal }) {
  return (
    <a {...(internal ? linkProps("/") : { href: "#top" })} className="flex items-center gap-3">
      <svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true">
        <defs>
          <linearGradient id="irisi-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8052ff" />
            <stop offset="100%" stopColor="#15846e" />
          </linearGradient>
        </defs>
        <path d="M9 1.2 16.6 16H1.4z" fill="none" stroke="url(#irisi-mark)" strokeWidth="1.3" />
      </svg>
      <span className="font-pixel text-[13px] uppercase tracking-[0.14em]">IRISI</span>
    </a>
  );
}

export default function App() {
  const active = useActiveSection();
  const backdrop = useRef(null);
  const path = usePath();
  const slug = path.startsWith("/modules/") ? decodeURIComponent(path.slice("/modules/".length)) : "";
  const currentModule = slug ? findModule(slug) : null;

  // Le champ reste plein dans le hero, puis s'efface pour laisser lire le texte.
  useEffect(() => {
    if (slug) {
      if (backdrop.current) backdrop.current.style.opacity = "0.3";
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const t = Math.min(1, window.scrollY / (window.innerHeight * 0.7));
      if (backdrop.current) backdrop.current.style.opacity = String(1 - t * 0.68);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [slug]);

  return (
    <>
      <div
        ref={backdrop}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-void"
      >
        <GradientASCII
          colors={["#15846e", "#ffffff", "#bdbdbd", "#8052ff"]}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={20}
          dpr={coarsePointer ? 1 : undefined}
          density={0.45}
          glyphOpacity={0.5}
          glow={0.25}
          depthOfField={0}
          flicker={0.15}
          softness={0.6}
          scale={1}
          flow={0.5}
          speed={1}
          gradientOpacity={0.12}
          grain={0.08}
          variation={0}
          mouseInteraction
          scrambleRadius={0.1}
          clickEffect="wave"
          intro
          lightMode={false}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-28 bg-gradient-to-b from-black from-45% to-transparent"
      />

      <header className="fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:py-6">
          <div className="flex items-center justify-between gap-4">
            <Logo internal={!!slug} />
            <a href="#contact" className="pill sm:hidden">
              Candidater
            </a>
          </div>
          <nav
            aria-label="Navigation principale"
            className="-mx-1 flex items-center gap-5 overflow-x-auto px-1 pb-1 [mask-image:linear-gradient(to_right,black_calc(100%-28px),transparent)] sm:gap-7 sm:overflow-visible sm:pb-0 sm:[mask-image:none] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {NAV_ITEMS.map((item) => {
              const to = `#${item.id}`;
              return (
                <a
                  key={item.id}
                  {...(slug ? linkProps(`/${to}`) : { href: to })}
                  className="nav-link"
                  aria-current={active === item.id ? "true" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
            <a href="#contact" className="pill ml-1 hidden shrink-0 sm:inline-flex">
              Candidater
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="relative">
        {slug ? (
          <ModulePage module={currentModule} />
        ) : (
          <>
        {/* HERO */}
        <section className="mx-auto max-w-[1280px] px-6 pt-28 pb-14 sm:pt-36 md:pb-20">
          <div className="max-w-[760px]">
            <p className="eyebrow">Cycle ingénieur · FST Marrakech · Semestres 1 à 6</p>
            <TechHeading
              as="h1"
              text={"Ingénierie en Réseaux\nInformatique & Systèmes\nd’Information"}
              size="clamp(2.1rem, 5.4vw, 4.4rem)"
              labels
              className="mt-8 max-w-[880px] text-bone"
            />
            <p className="body-light mt-8 max-w-[480px]">
              Concevoir, déployer et sécuriser les infrastructures réseau, le cloud et les
              systèmes d&rsquo;information de demain.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <a href="#formation" className="pill">
                Découvrir la formation
              </a>
              <a href="#orientation" className="ghost-link">
                Tester mon profil
              </a>
            </div>
          </div>

          <dl className="mt-16 grid max-w-[760px] grid-cols-2 gap-y-10 sm:grid-cols-4 md:mt-24">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="sr-only">{fact.label}</dt>
                <dd className="num text-[26px] font-light leading-none text-white">{fact.value}</dd>
                <dd className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* LA FILIÈRE */}
        <section id="filiere" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <SectionHeading
              label="La filière en bref"
              title={"Former des ingénieurs\nqui relient les systèmes\naux usages."}
            />
            <div>
              <p className="body-light max-w-[560px]">
                Le programme IRISI forme des ingénieurs spécialisés dans les réseaux informatiques
                et les systèmes d&rsquo;information : concevoir et administrer des infrastructures
                complexes, maîtriser les technologies de pointe — réseaux, bases de données, cloud,
                middleware — et piloter des projets en méthodes agiles et DevOps.
              </p>

              <div className="mt-12 grid gap-10 sm:grid-cols-3">
                {PILLARS.map((pillar) => (
                  <div key={pillar.title}>
                    <h3 className="eyebrow">{pillar.title}</h3>
                    <ul className="mt-5 space-y-3">
                      {pillar.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-[15px] font-extralight leading-snug text-mist"
                        >
                          <span aria-hidden="true" className="text-iris">
                            $
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FORMATION */}
        <section id="formation" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHeading
              label="Le parcours"
              title={"Six semestres, deux stages,\nun projet de fin d’études."}
            >
              <p className="body-light mt-6 max-w-[440px]">
                Ouvrez un semestre pour afficher le détail des modules et le stage associé.
              </p>
            </SectionHeading>
            <a className="ghost-link mb-2" href="/brochure-irisi.pdf" target="_blank" rel="noreferrer">
              Brochure PDF
            </a>
          </div>

          <div className="mt-12 md:mt-16">
            {SEMESTERS.map((semester) => (
              <details
                key={semester.n}
                name="semestre"
                className="group border-t border-white/10 last:border-b"
              >
                <summary className="flex items-center gap-5 py-6 md:py-7">
                  <span className="num w-7 text-[12px] tracking-[0.14em] text-ash">{semester.n}</span>
                  <span className="h-md flex-1">{semester.title}</span>
                  {semester.stage && (
                    <span className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-ash md:block">
                      {semester.stage}
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="text-[18px] leading-none text-iris transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="grid gap-x-12 gap-y-3 pb-8 sm:grid-cols-2 sm:pl-12">
                  {semester.modules.map((module, i) => (
                    <p
                      key={module}
                      className="flex gap-3 font-mono text-[12px] font-light leading-relaxed text-mist"
                    >
                      <span className="pt-[1px] text-[11px] text-iris/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {module}
                    </p>
                  ))}
                  {semester.stage && (
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-saffron md:hidden">
                      {semester.stage}
                    </p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </section>

        <ModulesSection />

        {/* MÉTIERS */}
        <section id="metiers" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <SectionHeading
              label="Débouchés"
              title={"Six métiers,\nun même socle technique."}
            />
            <div className="grid gap-x-16 sm:grid-cols-2">
              {CAREERS.map((career, i) => (
                <article key={career.title} className="group border-t border-white/10 py-6">
                  <div className="flex items-baseline gap-4">
                    <span className="num text-[11px] tracking-[0.14em] text-iris">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[19px] font-normal leading-tight tracking-[-0.02em] text-white transition-colors group-hover:text-saffron">
                      {career.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-8 text-[14px] font-extralight leading-snug text-ash">
                    {career.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ORIENTATION */}
        <section id="orientation" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
            <div>
              <SectionHeading
                label="Orientation"
                title="Trouver mon parcours."
              >
                <p className="body-light mt-6 max-w-[420px]">
                  Cinq questions, deux minutes : obtenez le profil qui correspond à vos goûts et les
                  modules à prioriser dans le programme.
                </p>
              </SectionHeading>

              <ol className="mt-12 space-y-5">
                {[
                  ["01", "Répondez au questionnaire", "5 questions · 2 min"],
                  ["02", "Obtenez votre profil dominant", "réseau · cloud · données · dev"],
                  ["03", "Recevez les modules à prioriser", "enregistrés dans le navigateur"],
                ].map(([n, title, detail]) => (
                  <li key={n} className="flex gap-4">
                    <span className="num pt-[2px] text-[11px] tracking-[0.14em] text-iris">{n}</span>
                    <span>
                      <span className="block text-[15px] font-normal text-white">{title}</span>
                      <span className="block text-[12px] uppercase tracking-[0.1em] text-ash">
                        {detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:pt-1">
              <OrientationQuiz />
            </div>
          </div>
        </section>

        {/* ADMISSION */}
        <section id="admission" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <SectionHeading label="Admission" title="Deux portes d’entrée." />

          <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:gap-24">
            {ADMISSIONS.map((item) => (
              <div key={item.title} className="border-t border-white/10 pt-6">
                <h3 className="h-md">{item.title}</h3>
                <p className="body-light mt-4 max-w-[420px]">{item.body}</p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.12em] text-saffron">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 max-w-[860px]">
            <h3 className="eyebrow">Questions fréquentes</h3>
            <div className="mt-6">
              {FAQ.map((item) => (
                <details key={item.q} name="faq" className="group border-t border-white/10 last:border-b">
                  <summary className="flex items-center gap-4 py-5">
                    <span className="flex-1 text-[16px] font-normal text-white">{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="text-[16px] leading-none text-iris transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="body-light max-w-[640px] pb-6 text-[16px]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24">
            <div>
              <p className="eyebrow">Contact</p>
              <TechHeading
                text={"Prêt à construire\nles réseaux de demain ?"}
                className="mt-5 max-w-[620px] text-bone"
              />
              <p className="body-light mt-6 max-w-[440px]">
                FST Marrakech — Département informatique, Université Cadi Ayyad.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-8">
                <a className="pill" href="mailto:contact@fstg-marrakech.ac.ma">
                  Candidater
                </a>
                <a className="ghost-link" href="/brochure-irisi.pdf" target="_blank" rel="noreferrer">
                  Brochure PDF
                </a>
              </div>
            </div>
            <address className="not-italic">
              <p className="eyebrow text-ash">Coordonnées</p>
              <ul className="mt-5 space-y-3 text-[15px] font-extralight text-mist">
                <li>Faculté des Sciences et Techniques</li>
                <li>Boulevard Prince Moulay Abdellah, Marrakech</li>
                <li>
                  <a className="transition-colors hover:text-white" href="mailto:contact@fstg-marrakech.ac.ma">
                    contact@fstg-marrakech.ac.ma
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </section>
          </>
        )}
      </main>

      <footer className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] font-extralight text-ash">
            <span className="font-normal text-white">IRISI</span> — FST Marrakech, Université Cadi
            Ayyad.
          </p>
          <nav aria-label="Liens de pied de page" className="flex flex-wrap gap-6">
            {[...NAV_ITEMS, { id: "contact", label: "Contact" }].map((item) => (
              <a
                key={item.id}
                {...(slug ? linkProps(`/#${item.id}`) : { href: `#${item.id}` })}
                className="nav-link"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <p className="text-[11px] uppercase tracking-[0.12em] text-ash/70">
            Portfolio étudiant — non officiel
          </p>
        </div>
      </footer>
    </>
  );
}
