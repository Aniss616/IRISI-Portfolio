const CARD_SHADOW = [
  '0 0 0 1px rgb(255 255 255 / 0.1)',
  '0 -12px 40px -16px rgb(0 0 0 / 0.6)',
  '0 24px 48px -24px rgb(0 0 0 / 0.7)'
].join(', ');

const ScrollStackItem = ({ children, itemClassName = '', style }) => (
  <div
    className={`relative box-border h-80 w-full origin-top rounded-[28px] p-10 text-bone will-change-transform ${itemClassName}`.trim()}
    style={{ background: '#1b1b1f', boxShadow: CARD_SHADOW, ...style }}
  >
    {children}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] bg-black opacity-[var(--scroll-stack-dim,0)]"
    />
  </div>
);


export default ScrollStackItem;
