import { useEffect, useRef, useState } from "react";
import FlexCarousel from "./FlexCarousel.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { FEATURED_MODULES } from "../data/modules.js";
import { preparePosters } from "../lib/poster.js";
import { linkProps } from "../router.js";

export default function ModulesSection() {
  const [items, setItems] = useState([]);
  const [focused, setFocused] = useState(-1);
  const linkRef = useRef(null);
  const sectionRef = useRef(null);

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

  // Les posters coûtent huit rendus canvas : on attend que la section approche
  // de l'écran, puis on les génère pendant un temps mort du navigateur.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    let alive = true;

    const build = () => {
      const run = () => {
        preparePosters(FEATURED_MODULES)
          .then(posters => {
            if (!alive) return;
            setItems(
              FEATURED_MODULES.map((module, index) => ({
                src: posters[index],
                alt: module.name,
                title: module.name,
                subtitle: module.semester,
              }))
            );
          })
          .catch(error => {
            // Sans poster, on garde la section utilisable : le contenu texte suffit.
            console.error("posters indisponibles", error);
          });
      };
      if (typeof requestIdleCallback === "function") requestIdleCallback(run, { timeout: 1200 });
      else setTimeout(run, 120);
    };

    if (typeof IntersectionObserver === "undefined") {
      build();
      return () => {
        alive = false;
      };
    }

    const observer = new IntersectionObserver(
      entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        build();
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(section);

    return () => {
      alive = false;
      observer.disconnect();
    };
  }, []);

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
        className="relative mt-12 h-[440px] w-full sm:h-[540px] lg:h-[640px]"
        style={{
          maskImage: "linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)",
        }}
      >
        {items.length ? (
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
            captureWheel={false}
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
        ) : (
          <p className="flex h-full items-center justify-center font-mono text-[11px] uppercase tracking-[0.12em] text-ash">
            chargement des modules…
          </p>
        )}
      </div>

    </section>
  );
}
