import ScrollStack, { ScrollStackItem } from "../components/ScrollStack.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { findModule } from "../data/modules.js";
import { SEMESTERS } from "../data/program.js";
import { SITE_CONTACT } from "../data/site.js";
import { useTheme } from "../lib/useTheme.js";

const moduleTitle = module =>
  typeof module === "string" ? module : findModule(module.slug)?.name ?? module.slug;

function SemesterStack({ theme }) {
  return (
    <ScrollStack
      flowMode
      stackPosition="12%"
      itemDistance={20}
      itemStackDistance={16}
      itemScale={0.05}
      baseScale={0.66}
      dimAmount={0.25}
      blurAmount={2}
      tiltAmount={14}
      rotationAmount={0}
      snap
      smoothScroll
    >
      {SEMESTERS.map(semester => (
        <ScrollStackItem key={semester.n} itemClassName="h-[490px] sm:h-[340px] lg:h-[300px]">
          <div className="flex h-full flex-col">
            <h3
              className="font-pixel text-[22px] leading-none tracking-[0.04em] sm:text-[26px]"
              style={{ color: theme[semester.colorToken] }}
            >
              {semester.title}
            </h3>

            <ul className="mt-6 grid auto-rows-min gap-y-1.5 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-2">
              {semester.modules.map((module, index) => (
                <li
                  key={typeof module === "string" ? module : module.slug}
                  className="flex gap-3 text-[15px] font-light leading-snug sm:text-[16px]"
                >
                  <span
                    className="font-mono text-[12px] leading-[1.5]"
                    style={{ color: theme[semester.colorToken] }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {moduleTitle(module)}
                </li>
              ))}
            </ul>
          </div>
        </ScrollStackItem>
      ))}
    </ScrollStack>
  );
}

export default function FormationSection() {
  const { colors: theme } = useTheme();

  return (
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
        <a
          className="ghost-link mb-2"
          href={SITE_CONTACT.brochure}
          target="_blank"
          rel="noreferrer"
        >
          Brochure PDF
        </a>
      </div>

      <div className="mt-12 md:mt-16">
        <SemesterStack theme={theme} />
      </div>
    </section>
  );
}
