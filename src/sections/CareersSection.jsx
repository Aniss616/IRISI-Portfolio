import SectionHeading from "../components/SectionHeading.jsx";
import { CAREERS } from "../data/program.js";

export default function CareersSection() {
  return (
    <section id="metiers" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <SectionHeading label="Débouchés" title={"Six métiers,\nun même socle technique."} />
        <div className="grid gap-x-16 sm:grid-cols-2">
          {CAREERS.map((career, index) => (
            <article key={career.title} className="group border-t border-white/10 py-6">
              <div className="flex items-baseline gap-4">
                <span className="num text-[11px] tracking-[0.14em] text-iris">
                  {String(index + 1).padStart(2, "0")}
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
  );
}
