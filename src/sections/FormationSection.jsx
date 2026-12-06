import HoverExpand from "../components/HoverExpand.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { findModule } from "../data/modules.js";
import { SEMESTERS, buildParcours } from "../data/program.js";
import { SITE_CONTACT } from "../data/site.js";
import { useTheme } from "../lib/useTheme.js";

const moduleTitle = module =>
  typeof module === "string" ? module : findModule(module.slug)?.name ?? module.slug;

function Parcours({ theme }) {
  const items = buildParcours(SEMESTERS).map(item => ({
    ...item,
    color: theme[item.colorToken],
    detail: item.detail.map(moduleTitle),
  }));

  return <HoverExpand items={items} label="Six semestres et trois stages" />;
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
            Survolez ou touchez un semestre pour voir ses modules ; les stages
            s’intercalent entre les semestres qui les précèdent.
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
        <Parcours theme={theme} />
      </div>
    </section>
  );
}
