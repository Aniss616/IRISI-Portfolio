import { useEffect, useRef, useState } from "react";
import GradientASCII from "./components/GradientASCII.jsx";
import TechHeading from "./components/TechHeading.jsx";
import ModulesSection from "./components/ModulesSection.jsx";
import SectionHeading from "./components/SectionHeading.jsx";
import ModulePage from "./pages/ModulePage.jsx";
import Folder from "./components/Folder.jsx";
import LineSidebar from "./components/LineSidebar.jsx";
import ScrollStack, { ScrollStackItem } from "./components/ScrollStack.jsx";
import { ADMISSIONS, CAREERS, FACTS, FAQ, PILLARS, SEMESTERS } from "./data/program.js";
import { findModule } from "./data/modules.js";
import { usePath, linkProps, navigate } from "./router.js";

const NAV_ITEMS = [
  { id: "filiere", label: "La filière" },
  { id: "formation", label: "Formation" },
  { id: "modules", label: "Modules" },
  { id: "metiers", label: "Métiers" },
  { id: "faq", label: "FAQ" },
  { id: "admission", label: "Admission" },
  { id: "contact", label: "Contact" },
];

// Un seul canvas WebGL plein écran : on réduit la résolution sur les appareils
// tactiles (souvent à DPR 3) et on laisse l'attribut absent ailleurs.
const coarsePointer =
  typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;

// La section active est la dernière dont le haut est passé sous la barre : plus
// simple à lire au scroll qu'un IntersectionObserver à marge centrale, et ça
// donne la bonne réponse dans les zones tampon entre deux sections.
function useActiveSection() {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      let current = "";
      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        // Une section au-delà du pli compte comme atteinte en fin de page.
        const reached = top <= 160 || window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
        if (reached) current = id;
      }
      setActive(current);
      // `window.scrollY` peut être fractionnaire : on garde la valeur brute (pas de Math.round).
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return { active, progress };
}

function LineNav({ active, progress, internal }) {
  const labels = NAV_ITEMS.map(item => item.label);
  const index = NAV_ITEMS.findIndex(item => item.id === active);
  return (
    <LineSidebar
      items={labels}
      // Pas d'écart entre entrées : chaque écart de largeur fixe fait partie du
      // groupe, donc les graduations se répartissent pareil entre toutes les
      // grandes lignes (libellés longs ou courts).
      itemWidth={84}
      itemGap={34}
      itemPadding={8}
      accentColor="#ffffff"
      textColor="#9a9a9a"
      markerColor="#4a4a4a"
      showIndex
      showMarker
      proximityRadius={70}
      maxShift={0}
      falloff="smooth"
      markerLength={18}
      markerGap={8}
      tickScale={0.8}
      minors={3}
      minorInset={4}
      fontSize={0.66}
      smoothing={140}
      vertical={false}
      active={index < 0 ? null : index}
      progress={progress}
      onItemClick={i => navigateTo(`#${NAV_ITEMS[i].id}`, internal)}
      className="hidden font-mono uppercase tracking-[0.1em] md:flex"
    />
  );
}

// Depuis une page module, les ancres de l'accueil passent par le routeur.
function navigateTo(to, internal) {
  if (internal) {
    navigate(to);
    return;
  }
  const target = document.getElementById(to.slice(1));
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  else window.location.hash = to;
  history.replaceState(null, "", to);
}


// Six semestres empilés : chaque carte porte sa teinte, reprise dans les
// numéros et les puces, pour rester lisible pendant l'empilement.
function SemesterStack() {
  return (
    <ScrollStack
      flowMode
      stackPosition="18%"
      itemDistance={70}
      itemStackDistance={26}
      itemScale={0.04}
      baseScale={0.94}
      snap
      smoothScroll
    >
      {SEMESTERS.map((semester) => (
        <ScrollStackItem
          key={semester.n}
          itemClassName="h-[360px]"
          style={{ borderRadius: 24, "--card-veil": semester.color, ["--card-veil"]: semester.color }}
        >
          <div
            className="flex h-full flex-col"
            style={{
              backgroundImage: `radial-gradient(120% 90% at 0% 0%, ${semester.color}2e 0%, transparent 60%)`,
              margin: "-2.5rem",
              padding: "2.5rem",
              borderRadius: 24,
            }}
          >
            <div className="flex items-baseline gap-4">
              <span
                className="font-pixel text-[13px] tracking-[0.14em]"
                style={{ color: semester.color }}
              >
                {semester.n}
              </span>
              <h3 className="text-[24px] font-light leading-none tracking-[-0.03em] sm:text-[26px]">{semester.title}</h3>
              {semester.stage && (
                <span
                  className="ml-auto hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] sm:block"
                  style={{ color: semester.color }}
                >
                  {semester.stage}
                </span>
              )}
            </div>

            <ul className="mt-5 grid auto-rows-min gap-y-1 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-1.5">
              {semester.modules.map((module, i) => (
                <li key={module} className="flex gap-2.5 text-[13px] font-extralight leading-snug opacity-85">
                  <span className="font-mono text-[10px] leading-[1.6] opacity-60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {module}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center gap-2 pt-3 font-mono text-[10px] uppercase tracking-[0.08em] opacity-60">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: semester.color }} />
              {semester.modules.length === 1
                ? "Projet de fin d’études"
                : `${semester.modules.length} modules · langues et Power Skills inclus`}
            </div>
          </div>
        </ScrollStackItem>
      ))}
    </ScrollStack>
  );
}

export default function App() {
  const { active, progress } = useActiveSection();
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
          characters=" =+xX0S8#@IRS{}_-:;,$%&/|\\^"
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

      <header className="fixed inset-x-0 top-0 z-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black from-55% to-transparent"
        />
        <div className="relative flex justify-center px-6 pb-3 pt-6">
          <LineNav active={slug ? -1 : active} progress={progress} internal={!!slug} />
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
                Chaque semestre s’empile au fil du scroll : les modules du semestre et le stage
                associé.
              </p>
            </SectionHeading>
            <a className="ghost-link mb-2" href="/brochure-irisi.pdf" target="_blank" rel="noreferrer">
              Brochure PDF
            </a>
          </div>

          <div className="mt-12 md:mt-16">
            <SemesterStack />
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

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
            <div>
              <SectionHeading label="FAQ" title={"Les questions\nqui reviennent."}>
                <p className="body-light mt-6 max-w-[420px]">
                  Cinq réponses tirées de la brochure. Ouvrez la pochette, chaque fiche répond à une
                  question.
                </p>
              </SectionHeading>

              <div className="mt-14">
                <Folder
                  label="FAQ IRISI"
                  items={FAQ.map((item) => ({ title: item.q, description: item.a }))}
                  mode="book"
                  variant="solid"
                  layout="spread"
                  color="#8052ff"
                  paperColor="#ffffff"
                  tabPosition="right"
                  openOn="click"
                  size={1.2}
                  tilt={0.5}
                  speed={1}
                  bounce={0.25}
                  frost={0.25}
                  peek
                  intro
                  draggable
                  zoomOnClick
                  theme="dark"
                />
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
                  ouvrir · cliquer une fiche · la glisser hors de la pochette
                </p>
              </div>
            </div>

            <ol className="w-full self-start border-t border-white/10">
              {FAQ.map((item, i) => (
                <li key={item.q} className="border-b border-white/10 py-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ash">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-[17px] font-normal leading-snug text-white">{item.q}</h3>
                  <p className="body-light mt-2 text-[15px]">{item.a}</p>
                </li>
              ))}
            </ol>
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
                <a className="pill" href="/brochure-irisi.pdf" target="_blank" rel="noreferrer">
                  Télécharger la brochure
                </a>
                <a className="ghost-link" href="mailto:contact@fstg-marrakech.ac.ma">
                  Écrire au département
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
