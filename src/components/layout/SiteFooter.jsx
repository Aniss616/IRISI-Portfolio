import { NAV_ITEMS } from "../../data/site.js";
import { linkProps } from "../../router.js";

export default function SiteFooter({ internal = false }) {
  return (
    <footer className="relative border-t border-white/10">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] font-extralight text-ash">
          <span className="font-normal text-white">IRISI</span> — FST Marrakech, Université Cadi
          Ayyad.
        </p>
        <nav aria-label="Liens de pied de page" className="flex flex-wrap gap-6">
          {NAV_ITEMS.map(({ id, label }) => {
            const href = internal ? `/#${id}` : `#${id}`;
            return (
              <a
                key={id}
                {...(internal ? linkProps(href) : { href })}
                className="nav-link"
              >
                {label}
              </a>
            );
          })}
        </nav>
        <p className="text-[11px] uppercase tracking-[0.12em] text-ash/70">
          Portfolio étudiant — non officiel
        </p>
      </div>
    </footer>
  );
}
