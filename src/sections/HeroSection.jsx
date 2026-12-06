import TechHeading from "../components/TechHeading.jsx";
import { FACTS } from "../data/program.js";

export default function HeroSection() {
  return (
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
    </section>
  );
}
