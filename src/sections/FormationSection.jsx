import HoverExpand from "../components/HoverExpand.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { findModule } from "../data/modules.js";
import { SEMESTERS, buildParcours } from "../data/program.js";
import { SITE_CONTACT } from "../data/site.js";
import { useTheme } from "../lib/useTheme.js";
import { getTranslations } from "../lib/useTranslation.js";

const moduleTitle = module =>
  typeof module === "string" ? module : findModule(module.slug)?.name ?? module.slug;

function Parcours({ theme }) {
  const isEn = typeof window !== 'undefined' && window.location.pathname.startsWith('/en');
  const items = buildParcours(SEMESTERS, isEn).map(item => ({
    ...item,
    color: theme[item.colorToken],
    detail: item.detail.map(moduleTitle),
  }));

  return <HoverExpand items={items} label={isEn ? "Six semesters and three internships" : "Six semestres et trois stages"} />;
}

export default function FormationSection() {
  const { colors: theme } = useTheme();
  const isEn = typeof window !== 'undefined' && window.location.pathname.startsWith('/en');

  return (
    <section id="formation" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHeading
          label={isEn ? "The Curriculum" : "Le parcours"}
          title={isEn ? "Six semesters, two internships,\none final year project." : "Six semestres, deux stages,\nun projet de fin d’études."}
        >
          <p className="body-light mt-6 max-w-[440px]">
            {isEn
              ? "Hover or touch a semester to view its modules; internships take place between the preceding semesters."
              : "Survolez ou touchez un semestre pour voir ses modules ; les stages s’intercalent entre les semestres qui les précèdent."}
          </p>
        </SectionHeading>
        <a
          className="ghost-link mb-2"
          href={SITE_CONTACT.brochure}
          target="_blank"
          rel="noreferrer"
        >
          {isEn ? "PDF Brochure" : "Brochure PDF"}
        </a>
      </div>

      <div className="mt-12 md:mt-16">
        <Parcours theme={theme} />
      </div>
    </section>
  );
}
