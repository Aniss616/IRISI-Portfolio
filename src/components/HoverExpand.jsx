import { useState } from "react";

/**
 * Ink that stays readable on the card fill: light fills get dark text, dark
 * fills get the on-primary token. Keeps the amber semester readable in dark.
 */
function inkOn(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return "var(--color-on-primary)";
  const channels = [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16) / 255);
  const [r, g, b] = channels.map(c =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4
    ? "#1a0d05"
    : "var(--color-on-primary)";
}

/**
 * Bande de cartes qui s’élargissent au survol (ou au focus clavier). Le détail
 * de la carte active s’affiche dans la carte sur grand écran, et sous la bande
 * sur écran étroit où la carte ouverte reste trop étroite pour le contenir.
 * `items` : { id, kicker, title, label?, meta?, detail: string[], color, tone }.
 */
export default function HoverExpand({ items, label }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div>
      <ul aria-label={label} className="flex h-[180px] list-none gap-1 sm:h-[440px]">
        {items.map((item, index) => {
          const isActive = index === active;
          const outline = item.tone === "outline";

          return (
            <li
              key={item.id}
              className="min-w-0"
              style={{
                flexGrow: isActive ? 4 : 1,
                flexBasis: 0,
                transition: "flex-grow 300ms ease",
              }}
            >
              <button
                type="button"
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                aria-pressed={isActive}
                className={`flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl p-3 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] motion-reduce:transition-none sm:p-4 ${
                  outline ? "border-2 bg-[var(--color-surface)]" : ""
                }`}
                style={
                  outline
                    ? { borderColor: item.color, color: item.color }
                    : { backgroundColor: item.color, color: inkOn(item.color) }
                }
              >
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.08em] opacity-70 sm:text-[11px] ${
                    isActive ? "block" : "hidden sm:block"
                  }`}
                >
                  {item.kicker}
                </span>

                {/* Fills the open card’s upper area, which is otherwise empty. */}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="hidden select-none text-center font-pixel text-[76px] leading-none opacity-10 sm:block"
                  >
                    {item.label ?? item.kicker}
                  </span>
                )}

                <span className={`min-w-0 ${isActive ? "block" : "hidden sm:block"}`}>
                  <span className="block hyphens-auto break-words font-pixel text-[13px] leading-tight sm:text-[15px]">
                    {isActive ? item.title : item.label ?? item.title}
                  </span>
                  {item.meta && (
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.06em] opacity-70">
                      {item.meta}
                    </span>
                  )}
                  {isActive && item.detail.length > 0 && (
                    <span className="mt-5 hidden text-[13px] font-light leading-snug opacity-90 sm:block">
                      {item.detail.map(line => (
                        <span key={line} className="mt-3 flex gap-2.5 first:mt-0">
                          <span
                            aria-hidden="true"
                            className="mt-[0.55em] size-[3px] shrink-0 rounded-full bg-current"
                          />
                          <span>{line}</span>
                        </span>
                      ))}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 sm:hidden">
        <p
          className="font-mono text-[11px] uppercase tracking-[0.08em]"
          style={{ color: current.color }}
        >
          {current.title}
          {current.meta ? ` · ${current.meta}` : ""}
        </p>
        {current.detail.length > 0 && (
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] font-light">
            {current.detail.map(line => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
