import { useEffect, useRef, useState } from "react";
import FlexCarousel from "../components/FlexCarousel.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { FEATURED_MODULES } from "../data/modules.js";
import { linkProps } from "../router.js";
import { useModulePosters } from "./ModulesSection/useModulePosters.js";

export default function ModulesSection() {
  const [focused, setFocused] = useState(-1);
  const linkRef = useRef(null);
  const { items, posterError, sectionRef } = useModulePosters();

  // Le clic sur la carte ouverte ne doit pas être capté par la rangée (elle le
  // prendrait pour un clic extérieur et refermerait la carte avant le lien).
  useEffect(() => {
    const link = linkRef.current;
    if (!link) return;
    const stop = event => event.stopPropagation();
    link.addEventListener("pointerdown", stop, true);
    link.addEventListener("pointerup", stop, true);
    return () => {
      link.removeEventListener("pointerdown", stop, true);
      link.removeEventListener("pointerup", stop, true);
    };
  }, [focused]);

  const target = FEATURED_MODULES[focused];

  return (
    <section id="modules" ref={sectionRef} className="relative py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading label="Sélection" title={"Modules à la une."}>
            <p className="body-light mt-6 max-w-[430px]">
              Les huit modules qui portent le métier, du back-end à l&rsquo;IA générative. Glissez la
              rangée, cliquez une carte pour l&rsquo;ouvrir.
            </p>
          </SectionHeading>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
            glisser · ← → · clic
          </p>
        </div>
      </div>

      {/* Pleine largeur : les cartes sont coupées par les bords et fondues. */}
      <div
        data-posters={items === null ? 'pending' : posterError ? 'error' : 'ready'}
        className={`relative mt-12 w-full ${items === null || posterError ? 'min-h-[440px]' : 'h-[440px] sm:h-[540px] lg:h-[640px]'}`}
        style={items === null || posterError ? undefined : {
          maskImage: "linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)",
        }}
      >
        {items === null || posterError ? (
          <ul aria-label="Modules disponibles" className="mx-auto grid max-w-[1280px] list-none gap-x-10 gap-y-5 px-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_MODULES.map(module => (
              <li key={module.slug} className="border-t border-bone/15 pt-4">
                <a className="ghost-link" {...linkProps(`/modules/${module.slug}`)}>
                  {module.name}
                </a>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
                  {module.code} · {module.semester}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <FlexCarousel
            items={items}
            preset="ribbon"
            intro="deal"
            cardHeight={0.68}
            gap={22}
            radius={10}
            fit="natural"
            lensWidth={0.8}
            lensHeight={0.8}
            tilt={2}
            roundness={1}
            bend={0.23}
            reach={0.51}
            curl="twist"
            dispersion={0.34}
            liquid={0}
            followCursor={false}
            squeeze={0.22}
            focusOnClick
            captions={false}
             autoplay={false}
             interval={4}
             captureWheel={true}
             onFocus={index => setFocused(index)}
          >
            {target && (
              <a
                {...linkProps(`/modules/${target.slug}`)}
                aria-label={`Ouvrir le module ${target.name}`}
                ref={linkRef}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[10px] outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-iris"
                style={{
                  width: "calc(var(--flex-carousel-card, 0px) * 0.75)",
                  height: "var(--flex-carousel-card, 0px)",
                }}
              >
                <span className="sr-only">Ouvrir le module {target.name}</span>
              </a>
            )}
          </FlexCarousel>
        )}
      </div>

      {items !== null && !posterError && (
        <details className="mx-auto mt-6 max-w-[1280px] px-6">
          <summary className="ghost-link">Liens vers les huit modules</summary>
          <ul className="mt-5 grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_MODULES.map(module => (
              <li key={module.slug}>
                <a className="ghost-link" {...linkProps(`/modules/${module.slug}`)}>{module.name}</a>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
