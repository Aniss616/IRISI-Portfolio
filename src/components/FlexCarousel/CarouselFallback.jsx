import { COMPONENT_DEFAULTS } from '../../data/translations.js';
import { fillTemplate } from '../../lib/template.js';

export default function CarouselFallback({
  items,
  label = COMPONENT_DEFAULTS.carousel.fallbackListLabel,
  imageLabel = COMPONENT_DEFAULTS.carousel.fallbackImageLabel,
  moduleLabel = COMPONENT_DEFAULTS.carousel.fallbackModuleLabel
}) {
  return (
    <ul
      aria-label={label}
      className="absolute inset-0 m-0 flex list-none items-center gap-5 overflow-x-auto px-6 py-4"
    >
      {items.map((item, index) => {
        const content = (
          <figure className="w-[min(68vw,300px)]">
            {item.src && !item.href ? (
              <img
                src={item.src}
                alt={item.alt || item.title || fillTemplate(imageLabel, { index: index + 1 })}
                className="aspect-[3/4] w-full rounded-[10px] object-cover"
              />
            ) : (
              <div className="flex aspect-[3/4] w-full items-center justify-center rounded-[10px] border border-bone/15 px-6 text-center text-[18px] text-bone">
                {item.title || item.alt || fillTemplate(moduleLabel, { index: index + 1 })}
              </div>
            )}
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
              {item.title || item.alt}
              {item.subtitle && <span className="ml-2 text-bone/60">{item.subtitle}</span>}
            </figcaption>
          </figure>
        );

        return (
          <li key={`${item.href || item.src || item.title}-${index}`} className="shrink-0">
            {item.href ? (
              <a
                aria-label={item.title || item.alt}
                className="block rounded-[10px] outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-iris"
                href={item.href}
              >
                {content}
              </a>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ul>
  );
}
