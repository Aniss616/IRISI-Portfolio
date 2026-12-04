import { Children, Fragment, isValidElement } from 'react';
import ScrollStackItem from './ScrollStackItem.jsx';
import { toLength } from './utils.js';
import { useScrollStack } from './useScrollStack.js';

const ScrollStack = ({
  children,
  className = '',
  itemDistance = 100,
  itemStackDistance = 24,
  stackPosition = '15%',
  itemScale = 0.05,
  baseScale = 0.8,
  dimAmount = 0.2,
  blurAmount = 0,
  tiltAmount = 0,
  rotationAmount = 0,
  holdDistance = 200,
  smoothScroll = true,
  snap = false,
  useWindowScroll = false,
  flowMode = false,
  onStackComplete
}) => {
  const items = Children.toArray(children);
  const inFlowRender = useWindowScroll || flowMode;
  const { rootRef, innerRef, endRef } = useScrollStack({
    itemDistance, itemStackDistance, stackPosition, itemScale, baseScale, dimAmount,
    blurAmount, tiltAmount, rotationAmount, holdDistance, smoothScroll, snap,
    useWindowScroll, flowMode, onStackComplete
  });

  return (
    <div
      ref={rootRef}
      className={`relative w-full ${inFlowRender ? '' : 'h-full overflow-x-hidden overflow-y-auto'} ${className}`.trim()}
    >
      <div ref={innerRef} className="relative px-[clamp(1rem,6%,5rem)]">
        {items.map((child, index) => {
          const gap = itemDistance - (items.length - index) * itemStackDistance;
          return (
            <Fragment key={isValidElement(child) ? (child.key ?? index) : index}>
              {index > 0 && (
                <div aria-hidden="true" style={{ height: Math.max(0, gap), marginTop: Math.min(0, gap) }} />
              )}
              <div
                data-stack-slot=""
                className="sticky"
                style={{
                  top: `calc(${toLength(stackPosition)} + ${index * itemStackDistance}px)`,
                  marginBottom: (items.length - 1 - index) * itemStackDistance,
                  zIndex: index + 1
                }}
              >
                {child}
              </div>
            </Fragment>
          );
        })}
        <div ref={endRef} aria-hidden="true" />
      </div>
    </div>
  );
};

export { ScrollStackItem };
export default ScrollStack;
