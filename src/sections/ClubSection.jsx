import SectionHeading from "../components/SectionHeading.jsx";

export const CSC_DATA = {
  title: "Computer Science Club",
  tagline: "Le pôle étudiant de l’innovation, du code et du partage à la FST de Marrakech.",
  description:
    "Le Computer Science Club (CSC) réunit les passionnés d’informatique, de développement, de cybersécurité et d’intelligence artificielle de la filière IRISI et de la FST. Véritable laboratoire d’idées et de projets collaboratifs, le club anime la vie étudiante à travers des hackathons, des ateliers techniques, des CTF (Capture The Flag) et des conférences avec des experts de l’industrie.",
  pillars: [
    {
      title: "Ateliers & Formations",
      desc: "Sessions pratiques de codage, découverte de nouveaux frameworks, DevOps et sécurité offensive/défensive.",
    },
    {
      title: "Hackathons & Projets",
      desc: "Conception collaborative de solutions innovantes, participation à des compétitions nationales et internationales.",
    },
    {
      title: "Networking & Partage",
      desc: "Échanges d’expériences entre promotions, mentorat par les anciens et rencontres avec l’écosystème tech.",
    },
  ],
  stats: [
    { value: "15+", label: "Événements par an" },
    { value: "300+", label: "Membres actifs" },
    { value: "5+", label: "Hackathons gagnés" },
  ],
  quote: "« Code, Create, Collaborate. Ensemble, repoussons les limites du possible. »",
};

export default function ClubSection() {
  return (
    <section id="club" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24 items-center">
        <div>
          <SectionHeading label="Vie Associative" title="Computer Science Club (CSC)" />
          <p className="body-light mt-6 max-w-[540px]">
            {CSC_DATA.description}
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {CSC_DATA.stats.map(stat => (
              <div key={stat.label} className="border-t border-bone/10 pt-4">
                <p className="text-[28px] font-light tracking-[-0.03em] text-saffron">{stat.value}</p>
                <p className="mt-1 text-[12px] font-extralight uppercase tracking-[0.12em] text-ash">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          {CSC_DATA.pillars.map((pillar, index) => (
            <article key={pillar.title} className="group border-t border-bone/10 py-6">
              <div className="flex items-baseline gap-4">
                <span className="num text-[11px] tracking-[0.14em] text-saffron">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[18px] font-normal leading-tight tracking-[-0.02em] text-bone transition-colors group-hover:text-saffron">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-2 pl-8 text-[14px] font-extralight leading-snug text-ash">
                {pillar.desc}
              </p>
            </article>
          ))}
          <div className="rounded-xl border border-bone/10 bg-bone/[0.02] p-6 mt-2">
            <p className="text-[14px] font-light italic text-mist">
              {CSC_DATA.quote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
