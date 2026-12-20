import { useFlexCarouselEngine } from './useFlexCarouselEngine.js';
import { COMPONENT_DEFAULTS } from '../../data/translations.js';
import { fillTemplate } from '../../lib/template.js';
import CarouselCaption from './CarouselCaption.jsx';
import CarouselFallback from './CarouselFallback.jsx';
import './styles.css';

export default function FlexCarousel(props) {
  const {
    containerRef,
    active,
    revealed,
    focusOpen,
    webglUnavailable,
    list,
    current,
    label
  } = useFlexCarouselEngine(props);
  const {
    cardHeight = 0.5,
    captions = true,
    children,
    className = '',
    style,
    listLabel,
    regionLabel = COMPONENT_DEFAULTS.carousel.regionLabel,
    statusTemplate = COMPONENT_DEFAULTS.carousel.statusTemplate
  } = props;
  const status = fillTemplate(statusTemplate, {
    label,
    current: active + 1,
    total: list.length
  });

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full cursor-grab touch-pan-y select-none overflow-hidden outline-none [-webkit-tap-highlight-color:transparent] focus-visible:shadow-[inset_0_0_0_2px_rgba(128,128,140,0.55)] data-[hover=open]:cursor-zoom-in data-[hover=close]:cursor-zoom-out data-[dragging]:cursor-grabbing ${className}`.trim()}
      style={{ ...style, '--flex-carousel-half': `${Math.min(Math.max(cardHeight, 0.05), 1) * 50}%` }}
      role="region"
      aria-roledescription="carousel"
      aria-label={regionLabel}
      tabIndex={webglUnavailable ? undefined : 0}
    >
      {webglUnavailable ? (
        <CarouselFallback items={list} label={listLabel} />
      ) : (
        <>
          {captions && current && revealed && (
            <CarouselCaption
              current={current}
              active={active}
              count={list.length}
              focusOpen={focusOpen}
            />
          )}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {status}
          </div>
          {children}
        </>
      )}
    </div>
  );
}
