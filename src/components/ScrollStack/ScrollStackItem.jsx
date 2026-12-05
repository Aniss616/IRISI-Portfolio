const ScrollStackItem = ({ children, itemClassName = '', style }) => (
  <div
    className={`relative box-border h-80 w-full origin-top rounded-[28px] p-10 text-bone will-change-transform ${itemClassName}`.trim()}
    style={{ background: 'var(--color-stack-surface)', boxShadow: 'var(--color-stack-shadow)', ...style }}
  >
    {children}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-[var(--scroll-stack-dim,0)]"
      style={{ background: 'var(--color-stack-dim)' }}
    />
  </div>
);


export default ScrollStackItem;
