import GradientASCII from "../components/GradientASCII.jsx";
import TechHeading from "../components/TechHeading.jsx";
import { FACTS } from "../data/program.js";
import { useTheme } from "../lib/useTheme.js";

// Le canvas ne vit que dans le hero : l'IntersectionObserver du moteur coupe la
// boucle de rendu dès qu'il sort de l'écran, et le reste du site garde le fond uni.
const coarsePointer =
  typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;

export default function HeroSection() {
  const { colors: theme, resolved } = useTheme();

  return (
    <section className="relative isolate">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <GradientASCII
          colors={[theme.accentSecondary, theme.textPrimary, theme.textTertiary, theme.primary]}
          shape="horizon"
          characters=" =+xX0S8#@IRS{}_-:;,$%&/|\\^"
          cellSize={20}
          /* Les gros glyphes restent nets à 1,5×, avec moins de pixels à traiter
             qu'une résolution retina complète. */
          dpr={coarsePointer ? 1 : 1.5}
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
          lightMode={resolved === "light"}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-void" />
      </div>

      <div className="mx-auto max-w-[1280px] px-6 pt-28 pb-14 sm:pt-36 md:pb-20">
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
            <a href="#filiere-cartes" className="pill">
              Découvrir la filière
            </a>
          </div>
        </div>

        <dl className="mt-16 grid max-w-[760px] grid-cols-2 gap-y-10 sm:grid-cols-4 md:mt-24">
          {FACTS.map(fact => (
            <div key={fact.label}>
              <dt className="sr-only">{fact.label}</dt>
              <dd className="num text-[26px] font-light leading-none text-bone">{fact.value}</dd>
              <dd className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
                {fact.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
