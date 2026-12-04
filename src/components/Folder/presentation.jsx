import { isValidElement } from 'react';

export const THEMES = {
  dark: {
    '--folder-ground': 'rgba(0, 0, 0, 0.42)',
    '--folder-ground-soft': 'rgba(0, 0, 0, 0.26)',
    '--folder-focus': '#ffffff'
  },
  light: {
    '--folder-ground': 'rgba(24, 22, 40, 0.16)',
    '--folder-ground-soft': 'rgba(24, 22, 40, 0.1)',
    '--folder-focus': '#18181b'
  }
};

export const LAYER = 'absolute top-0 left-0 origin-top-left will-change-transform';
export const FACE = 'absolute inset-0 overflow-hidden';
export const TAB_TEXT =
  'absolute top-0 box-border flex items-center justify-center overflow-hidden leading-none font-semibold text-ellipsis whitespace-nowrap';
export const TAB_STYLE = {
  height: 'var(--folder-tab-h)',
  paddingTop: 'calc(1px * var(--folder-scale))',
  color: 'var(--folder-tab-ink)',
  fontSize: 'calc(10.5px * var(--folder-scale))',
  letterSpacing: '-0.005em'
};
export const RECT_SHADOW =
  '0 calc(1px * var(--folder-scale)) calc(2px * var(--folder-scale)) var(--folder-ground), 0 calc(10px * var(--folder-scale)) calc(28px * var(--folder-scale)) var(--folder-ground-soft)';
export const PAPER_SHADOW =
  '0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 calc(1px * var(--folder-scale)) calc(2px * var(--folder-scale)) rgba(0, 0, 0, 0.12), 0 calc((2px + var(--folder-lift, 0) * 16px) * var(--folder-scale)) calc((5px + var(--folder-lift, 0) * 26px) * var(--folder-scale)) rgba(0, 0, 0, calc(0.1 + var(--folder-lift, 0) * 0.14))';
export const FACE_LIGHT =
  'linear-gradient(rgba(255, 255, 255, var(--folder-glint, 0)), rgba(255, 255, 255, var(--folder-glint, 0))), rgba(0, 0, 0, var(--folder-dim, 0))';
export const GUTTER = 'linear-gradient(90deg, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0))';
export const INSIDE_FILL = 'linear-gradient(180deg, var(--folder-inside-top), var(--folder-inside-bottom))';
export const GLASS_FACE = {
  background:
    'linear-gradient(160deg, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.08) 46%, rgba(255, 255, 255, 0.16) 100%), rgba(var(--folder-rgb), 0.24)',
  boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
  WebkitBackdropFilter: 'blur(var(--folder-frost)) saturate(1.8)',
  backdropFilter: 'blur(var(--folder-frost)) saturate(1.8)'
};
export const SKINS = {
  solid: {
    back: INSIDE_FILL,
    outer: {
      background:
        'linear-gradient(160deg, var(--folder-front-top) 0%, var(--folder-base) 48%, var(--folder-front-bottom) 100%)',
      boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 0 0 1px rgba(255, 255, 255, 0.05)'
    },
    inner: { background: INSIDE_FILL }
  },
  glass: { back: INSIDE_FILL, outer: GLASS_FACE, inner: GLASS_FACE },
  matte: {
    back: 'var(--folder-inside-bottom)',
    outer: { background: 'var(--folder-base)' },
    inner: { background: 'var(--folder-inside-bottom)' }
  }
};

export const DOC_STYLE = {
  gap: 'calc(6px * var(--folder-scale))',
  padding: 'calc(14px * var(--folder-scale)) calc(13px * var(--folder-scale))'
};
export const DOC_TITLE_STYLE = {
  marginBottom: 'calc(4px * var(--folder-scale))',
  color: 'var(--folder-paper-text)',
  fontSize: 'calc(11px * var(--folder-scale))',
  letterSpacing: '-0.01em'
};
export const DOC_TEXT_STYLE = {
  marginTop: 'calc(-6px * var(--folder-scale))',
  marginBottom: 'calc(4px * var(--folder-scale))',
  color: 'var(--folder-paper-ink-strong)',
  fontSize: 'calc(9px * var(--folder-scale))'
};
export const DOC_HEADING_STYLE = {
  height: 'calc(7px * var(--folder-scale))',
  marginBottom: 'calc(4px * var(--folder-scale))',
  background: 'var(--folder-paper-ink-strong)'
};
export const DOC_LINE_STYLE = { height: 'calc(4px * var(--folder-scale))', background: 'var(--folder-paper-ink)' };
export const DOC_BLOCK_STYLE = {
  height: 'calc(40px * var(--folder-scale))',
  margin: 'calc(3px * var(--folder-scale)) 0',
  borderRadius: 'calc(5px * var(--folder-scale))',
  background: 'var(--folder-paper-ink)'
};
export const PHOTO_STYLE = { inset: 'calc(5px * var(--folder-scale))', borderRadius: 'calc(3px * var(--folder-scale))' };

export const DocumentCard = ({ title, description }) => (
  <div className="box-border flex h-full flex-col" style={DOC_STYLE}>
    {title ? (
      <span
        className="overflow-hidden leading-[1.2] font-semibold text-ellipsis whitespace-nowrap"
        style={DOC_TITLE_STYLE}
      >
        {title}
      </span>
    ) : (
      <span className="w-[56%] flex-none rounded-full" style={DOC_HEADING_STYLE} />
    )}
    {description && (
      <span className="leading-[1.3]" style={DOC_TEXT_STYLE}>
        {description}
      </span>
    )}
    <span className="flex-none rounded-full" style={{ ...DOC_LINE_STYLE, width: '92%' }} />
    <span className="flex-none rounded-full" style={{ ...DOC_LINE_STYLE, width: '84%' }} />
    <span className="flex-none rounded-full" style={{ ...DOC_LINE_STYLE, width: '88%' }} />
    <span className="flex-none opacity-75" style={DOC_BLOCK_STYLE} />
    <span className="flex-none rounded-full" style={{ ...DOC_LINE_STYLE, width: '80%' }} />
    <span className="flex-none rounded-full" style={{ ...DOC_LINE_STYLE, width: '62%' }} />
  </div>
);

export const renderItem = item => {
  if (isValidElement(item)) return item;
  if (typeof item === 'string' || typeof item === 'number') return <DocumentCard title={String(item)} />;
  if (item && typeof item === 'object') {
    if (item.image) {
      return (
        <div className="absolute overflow-hidden" style={PHOTO_STYLE}>
          <img
            src={item.image}
            alt={item.alt ?? item.title ?? ''}
            draggable={false}
            className="pointer-events-none block h-full w-full object-cover [-webkit-user-drag:none]"
          />
        </div>
      );
    }
    if (item.content) return item.content;
    return <DocumentCard title={item.title} description={item.description} />;
  }
  return <DocumentCard />;
};

