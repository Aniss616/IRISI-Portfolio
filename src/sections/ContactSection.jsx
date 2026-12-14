import TechHeading from "../components/TechHeading.jsx";
import { SITE_CONTACT } from "../data/site.js";
import { getTranslations } from "../lib/useTranslation.js";

export default function ContactSection() {
  const t = getTranslations().contactSection;

  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <TechHeading
            text={t.title}
            className="mt-5 max-w-[620px] text-bone"
          />
          <p className="body-light mt-6 max-w-[440px]">{t.institution}</p>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <a className="pill" href={SITE_CONTACT.brochure} target="_blank" rel="noreferrer">
              {t.brochure}
            </a>
            <a className="ghost-link" href={`mailto:${SITE_CONTACT.email}`}>
              {t.writeUs}
            </a>
          </div>
        </div>
        <address className="not-italic">
          <p className="eyebrow text-ash">{t.addressTitle}</p>
          <ul className="mt-5 space-y-3 text-[15px] font-extralight text-mist">
            {t.address.map(line => (
              <li key={line}>{line}</li>
            ))}
            <li>
              <a className="transition-colors hover:text-bone" href={`mailto:${SITE_CONTACT.email}`}>
                {SITE_CONTACT.email}
              </a>
            </li>
          </ul>
        </address>
      </div>
    </section>
  );
}
