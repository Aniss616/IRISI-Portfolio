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
    { value: "11", label: "Chefs de pôles et responsables" },
    { value: "300+", label: "Membres" },
    { value: "∞", label: "Opportunités d'apprentissage" },
  ],
  socials: [
    {
      name: "Instagram",
      url: "https://www.instagram.com/csc.club_",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/club-csc",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@csc.club_fstg",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
          <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" />
        </svg>
      ),
    },
  ],
};

export default function ClubSection() {
  return (
    <section id="club" className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24 items-center">
        <div>
          <SectionHeading label="Vie Associative" title="Computer Science Club (CSC)" />
          <p className="body-light mt-6 max-w-135">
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
          <div className="rounded-xl border border-bone/10 bg-bone/2 p-6 mt-2 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[14px] font-light text-mist">Suivre le club :</span>
            <div className="flex items-center gap-5">
              {CSC_DATA.socials.map(social => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="p-2 rounded-lg border border-bone/10 bg-bone/2 text-bone transition-all duration-200 hover:border-saffron/40 hover:text-saffron hover:bg-bone/5"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
