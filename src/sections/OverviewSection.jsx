import SectionHeading from "../components/SectionHeading.jsx";
import { PILLARS } from "../data/program.js";

export default function OverviewSection() {
  return (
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
            {PILLARS.map(pillar => (
              <div key={pillar.title}>
                <h3 className="eyebrow">{pillar.title}</h3>
                <ul className="mt-5 space-y-3">
                  {pillar.items.map(item => (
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
  );
}
