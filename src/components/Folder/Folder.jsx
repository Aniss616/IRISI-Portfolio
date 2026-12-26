import { useTranslation } from '../../lib/useTranslation.js';
import { Children, isValidElement, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { COMPONENT_DEFAULTS } from '../../data/translations.js';
import { fillTemplate } from '../../lib/template.js';
import { DEFAULT_ITEMS, MAX_ITEMS } from './constants.js';
import { backPath, clamp, luma, measureFolder, mixRgb, parseColor, rgbString } from './geometry.js';
import {
  FACE,
  FACE_LIGHT,
  GUTTER,
  LAYER,
  PAPER_SHADOW,
  RECT_SHADOW,
  SKINS,
  TAB_STYLE,
  TAB_TEXT,
  THEMES,
  renderItem
} from './presentation.jsx';
import { useFolderEngine } from './useFolderEngine.js';
import { createGlass } from './glassRenderer.js';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const Folder = ({
  items,
  label,
  ariaLabel,
  mode = 'flap',
  variant = 'solid',
  color = '#3d8bff',
  paperColor = '#ffffff',
  tabPosition = 'right',
  layout = 'spread',
  size = 1,
  openOn = 'click',
  open,
  defaultOpen = false,
  onOpenChange,
  onItemClick,
  onItemDrop,
  draggable = true,
  zoomOnClick = true,
  peek = true,
  intro = true,
  tilt = 0.5,
  bounce = 0.4,
  speed = 1,
  frost = 0.25,
  closeOnOutsideClick = true,
  theme = 'dark',
  className = '',
  style,
  children
}) => {
  const { folderName } = useTranslation();
  const rootRef = useRef(null);
  const backRef = useRef(null);
  const frontRef = useRef(null);
  const groundRef = useRef(null);
  const castRef = useRef(null);
  const shadeRef = useRef(null);
  const glassRef = useRef(null);
  const itemRefs = useRef([]);
  const measureRef = useRef(null);
  const engineRef = useRef(null);
  const rendererRef = useRef(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [labelWidth, setLabelWidth] = useState(0);
  const [outside, setOutside] = useState([]);
  const [gpu, setGpu] = useState(false);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? Boolean(open) : internalOpen;
  const book = mode === 'book';
  const glass = variant === 'glass';

  const entries = useMemo(() => {
    const custom = Children.toArray(children).filter(isValidElement);
    const source = custom.length ? custom : items?.length ? items : DEFAULT_ITEMS;
    return source.slice(0, MAX_ITEMS);
  }, [children, items]);
  const count = entries.length;

  const scale = Math.max(0.3, Number(size) || 1);
  const g = measureFolder(book, scale, labelWidth, Boolean(label), tabPosition);
  const total = g.tabH + g.h;
  const view = book
    ? { x: -0.75 * g.w, y: -0.25 * total, width: 2.5 * g.w, height: 1.5 * total }
    : { x: -0.25 * g.w, y: -0.1 * total, width: 1.5 * g.w, height: 1.3 * total };

  useIsomorphicLayoutEffect(() => {
    const node = measureRef.current;
    if (!node) return undefined;
    let active = true;
    const measure = () => {
      if (active) setLabelWidth(node.offsetWidth);
    };
    measure();
    document.fonts?.ready.then(measure);
    return () => {
      active = false;
    };
  }, [label, scale]);

  const setOpen = useCallback(
    next => {
      const value = typeof next === 'function' ? next(isOpen) : next;
      if (!isControlled) setInternalOpen(value);
      if (value !== isOpen) onOpenChange?.(value);
    },
    [isControlled, isOpen, onOpenChange]
  );

  const setOpenRef = useRef(setOpen);
  setOpenRef.current = setOpen;

  const rgb = parseColor(color);
  const paper = parseColor(paperColor);
  const backTone = mixRgb(rgb, [0, 0, 0], 0.16);
  const insideTop = rgbString(mixRgb(rgb, [0, 0, 0], 0.08));
  const insideBottom = rgbString(backTone);

  const settingsRef = useRef(null);
  settingsRef.current = {
    open: isOpen,
    layout,
    openOn,
    peek,
    intro,
    draggable,
    zoomOnClick,
    closeOnOutsideClick,
    onItemClick,
    onItemDrop,
    tilt: clamp(tilt, 0, 1.5),
    bounce: clamp(bounce, 0, 1),
    speed: clamp(speed, 0.2, 3),
    frost: clamp(frost, 0, 1),
    count,
    entries,
    glass,
    light: theme === 'light',
    tint: rgb,
    insideTop,
    insideBottom,
    insideTone: [mixRgb(rgb, [0, 0, 0], 0.08).map(v => v / 255), backTone.map(v => v / 255)],
    content: `${mode}|${scale}|${paperColor}|${color}|${g.tabX}|${g.tabW}`,
    depth: Math.round(Math.max(g.w, g.h) * 5),
    view,
    g
  };

  useFolderEngine({
    rootRef,
    backRef,
    frontRef,
    groundRef,
    castRef,
    shadeRef,
    glassRef,
    itemRefs,
    engineRef,
    rendererRef,
    settingsRef,
    setOpenRef,
    setOutside
  });

  useEffect(() => {
    if (!glass) return undefined;
    const canvas = glassRef.current;
    if (!canvas) return undefined;
    let renderer;
    try {
      renderer = createGlass(canvas);
    } catch {
      return undefined;
    }
    if (!renderer) return undefined;
    rendererRef.current = renderer;
    setGpu(true);
    const onLost = event => {
      event.preventDefault();
      rendererRef.current = null;
      setGpu(false);
    };
    canvas.addEventListener('webglcontextlost', onLost);
    engineRef.current?.invalidate();
    return () => {
      canvas.removeEventListener('webglcontextlost', onLost);
      renderer.dispose();
      if (rendererRef.current === renderer) rendererRef.current = null;
      setGpu(false);
    };
  }, [glass]);

  useEffect(() => {
    engineRef.current?.wake();
  }, [
    isOpen, layout, openOn, peek, intro, draggable, zoomOnClick, closeOnOutsideClick,
    tilt, bounce, speed, frost, count, entries, glass, theme, color, paperColor,
    mode, scale, label, g.tabX, g.tabW
  ]);

  const toggle = () => {
    if (engineRef.current?.blur()) return;
    if (openOn === 'hover') return;
    setOpen(!isOpen);
  };

  const onItemActivate = (event, index) => {
    const engine = engineRef.current;
    if (!engine) return;
    if (engine.consumeClick()) {
      event.stopPropagation();
      return;
    }
    if (!engine.interactive(index)) return;
    event.stopPropagation();
    engine.select(index);
  };

  const skin = SKINS[variant] ?? SKINS.solid;
  const vars = {
    ...(THEMES[theme] ?? THEMES.dark),
    '--folder-rgb': rgb.join(', '),
    '--folder-base': rgbString(rgb),
    '--folder-front-top': rgbString(mixRgb(rgb, [255, 255, 255], 0.12)),
    '--folder-front-bottom': rgbString(mixRgb(rgb, [0, 0, 0], 0.06)),
    '--folder-inside-top': insideTop,
    '--folder-inside-bottom': insideBottom,
    '--folder-tab-ink': luma(backTone) > 0.6 ? 'rgba(0, 0, 0, 0.72)' : 'rgba(255, 255, 255, 0.92)',
    '--folder-paper': rgbString(paper),
    '--folder-paper-ink': rgbString(mixRgb(paper, [0, 0, 0], 0.11)),
    '--folder-paper-ink-strong': rgbString(mixRgb(paper, [0, 0, 0], 0.28)),
    '--folder-paper-text': rgbString(mixRgb(paper, [0, 0, 0], 0.72)),
    '--folder-w': `${g.w}px`,
    '--folder-h': `${g.h}px`,
    '--folder-tab-h': `${g.tabH}px`,
    '--folder-front-y': `${g.frontTop}px`,
    '--folder-front-h': `${g.frontH}px`,
    '--folder-r': `${g.r}px`,
    '--folder-front-radius': book ? `0 ${g.r}px ${g.r}px 0` : `${g.r}px`,
    '--folder-doc-w': `${g.docW}px`,
    '--folder-doc-h': `${g.docH}px`,
    '--folder-frost': `${(1.5 + clamp(frost, 0, 1) * 10) * scale}px`,
    '--folder-depth': `${settingsRef.current.depth}px`,
    '--folder-scale': scale,
    width: 'var(--folder-w)',
    height: 'calc(var(--folder-tab-h) + var(--folder-h))',
    ...style
  };

  const shape = backPath(g);
  const folderLabel = ariaLabel || (
    label
      ? fillTemplate(COMPONENT_DEFAULTS.folder.ariaLabelTemplate, { label })
      : COMPONENT_DEFAULTS.folder.fallbackLabel
  );

  return (
    <div
      ref={rootRef}
      className={`group/folder relative inline-block align-middle select-none [-webkit-tap-highlight-color:transparent] [&[data-dragging]]:cursor-grabbing [&[data-dragging]_*]:cursor-grabbing! ${className}`.trim()}
      data-mode={book ? 'book' : 'flap'}
      data-variant={variant}
      data-theme={theme === 'light' ? 'light' : 'dark'}
      data-open={isOpen ? '' : undefined}
      data-gl={glass && gpu ? '' : undefined}
      data-draggable={draggable ? '' : undefined}
      style={vars}
    >
      <div
        className="group/stage absolute inset-0 isolate cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-iris"
        style={{
          perspective: 'var(--folder-depth)',
          perspectiveOrigin: 'calc(var(--folder-w) / 2) calc(var(--folder-tab-h) + var(--folder-h) / 2)'
        }}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
<<<<<<< HEAD
        aria-label={folderLabel}
=======
        aria-label={folderName(label)}
>>>>>>> feature/issues-12-14
        onClick={toggle}
        onKeyDown={event => {
          if (event.target !== event.currentTarget) return;
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggle();
          }
        }}
      >
        <span
          ref={groundRef}
          className={`${LAYER} pointer-events-none z-[1]`}
          style={
            book
              ? {
                  width: 'var(--folder-w)',
                  height: 'var(--folder-h)',
                  borderRadius: 'var(--folder-front-radius)',
                  boxShadow: RECT_SHADOW
                }
              : {
                  width: 'var(--folder-w)',
                  height: 'calc(var(--folder-h) * 0.14)',
                  marginTop: 'calc(var(--folder-h) * -0.07)',
                  borderRadius: '50%',
                  background: 'var(--folder-ground)',
                  filter: 'blur(calc(var(--folder-h) * 0.05))'
                }
          }
          aria-hidden="true"
        />
        {book && (
          <span
            ref={castRef}
            className={`${LAYER} pointer-events-none z-[1]`}
            style={{
              width: 'var(--folder-w)',
              height: 'calc(var(--folder-h) - var(--folder-front-y) + var(--folder-tab-h))',
              borderRadius: 'var(--folder-front-radius)',
              boxShadow: RECT_SHADOW
            }}
            aria-hidden="true"
          />
        )}

        <div
          ref={backRef}
          className={`${LAYER} z-[4]`}
          style={{ width: 'var(--folder-w)', height: 'calc(var(--folder-tab-h) + var(--folder-h))' }}
          aria-hidden="true"
        >
          <div className="absolute inset-0" style={{ clipPath: `path('${shape}')`, background: skin.back }}>
            {book && (
              <span
                className="absolute bottom-0 left-0"
                style={{
                  top: 'var(--folder-tab-h)',
                  width: 'calc(12px * var(--folder-scale))',
                  background: GUTTER,
                  opacity: 'var(--folder-gutter, 0)'
                }}
              />
            )}
          </div>
          <svg
            className="pointer-events-none absolute inset-0 overflow-visible"
            width={g.w}
            height={total}
            viewBox={`0 0 ${g.w} ${total}`}
          >
            <path
              d={shape}
              fill="none"
              className="group-focus-visible/stage:[stroke-width:2px] group-focus-visible/stage:[stroke:var(--folder-focus)]"
            />
          </svg>
          {label && (
            <span
              className={TAB_TEXT}
              style={{ ...TAB_STYLE, left: g.tabX, width: g.tabW, opacity: 'var(--folder-label, 1)' }}
            >
              {label}
            </span>
          )}
        </div>

        {entries.map((item, index) => {
          const interactive = isOpen || outside.includes(index);
          return (
            <div
              key={isValidElement(item) && item.key != null ? item.key : index}
              ref={node => {
                itemRefs.current[index] = node;
              }}
              className={`${LAYER} z-[10] overflow-hidden outline-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:[outline-color:var(--folder-focus)]`}
              style={{
                width: 'var(--folder-doc-w)',
                height: 'var(--folder-doc-h)',
                borderRadius: 'calc(7px * var(--folder-scale))',
                background: 'var(--folder-paper)',
                boxShadow: PAPER_SHADOW,
                cursor: draggable ? 'grab' : isOpen ? 'pointer' : undefined,
                touchAction: draggable ? 'none' : undefined
              }}
              data-folder-item={index}
              role={interactive ? 'button' : undefined}
              tabIndex={interactive ? 0 : -1}
              onClick={event => onItemActivate(event, index)}
              onKeyDown={event => {
                if (!interactive || (event.key !== 'Enter' && event.key !== ' ')) return;
                event.preventDefault();
                event.stopPropagation();
                engineRef.current?.select(index);
              }}
            >
              {renderItem(item)}
            </div>
          );
        })}

        {book && (
          <span
            ref={shadeRef}
            className={`${LAYER} pointer-events-none z-[39] opacity-0`}
            style={{
              width: 'var(--folder-w)',
              height: 'var(--folder-front-h)',
              borderRadius: 'var(--folder-front-radius)',
              background: 'linear-gradient(90deg, rgba(0, 0, 0, 0.34), rgba(0, 0, 0, 0.16))',
              filter: 'blur(calc(6px * var(--folder-scale)))'
            }}
            aria-hidden="true"
          />
        )}

        <div
          ref={frontRef}
          className={`group/front ${LAYER} z-[40]`}
          style={{ width: 'var(--folder-w)', height: 'var(--folder-front-h)' }}
          data-face="outer"
          aria-hidden="true"
        >
          <div
            className={`${FACE} group-data-[face=inner]/front:invisible group-data-[gl]/folder:invisible!`}
            style={{ ...skin.outer, borderRadius: 'var(--folder-front-radius)' }}
          >
            <span
              className="pointer-events-none absolute inset-0 rounded-[inherit]"
              style={{ background: FACE_LIGHT }}
            />
          </div>
          {book && (
            <div
              className={`${FACE} invisible group-data-[face=inner]/front:visible group-data-[gl]/folder:invisible!`}
              style={{ ...skin.inner, borderRadius: 'var(--folder-front-radius)', left: -1 }}
            >
              <span
                className="absolute top-0 bottom-0 left-0"
                style={{ width: 'calc(12px * var(--folder-scale))', background: GUTTER }}
              />
              <span
                className="pointer-events-none absolute inset-0 rounded-[inherit]"
                style={{ background: FACE_LIGHT }}
              />
            </div>
          )}
        </div>

        {glass && (
          <canvas
            ref={glassRef}
            className="pointer-events-none absolute z-[40]"
            aria-hidden="true"
            style={{ left: view.x, top: view.y, width: view.width, height: view.height }}
          />
        )}
      </div>

      {label && (
        <span
          ref={measureRef}
          className={`${TAB_TEXT} pointer-events-none invisible`}
          style={{ ...TAB_STYLE, left: 0, padding: 0 }}
          aria-hidden="true"
        >
          {label}
        </span>
      )}
    </div>
  );
};

export default Folder;
