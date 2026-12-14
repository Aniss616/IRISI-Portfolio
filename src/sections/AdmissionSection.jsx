import SectionHeading from "../components/SectionHeading.jsx";
import { getTranslations } from "../lib/useTranslation.js";

export default function AdmissionSection() {
  const t = getTranslations().admissionSection;

  return (
    <section id="admission" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
      <SectionHeading label={t.eyebrow} title={t.title} />

      <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:gap-24">
        {t.admissions.map(item => (
          <div key={item.title} className="border-t border-bone/10 pt-6">
            <h3 className="h-md">{item.title}</h3>
            <p className="body-light mt-4 max-w-[420px]">{item.body}</p>
            <p className="mt-4 text-[11px] uppercase tracking-[0.12em] text-saffron">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
