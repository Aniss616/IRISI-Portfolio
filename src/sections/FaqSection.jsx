import { useEffect, useRef, useState } from "react";
import Folder from "../components/Folder/Folder.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { useTheme } from "../lib/useTheme.js";
import { useTranslation } from "../lib/useTranslation.js";

export default function FaqSection() {
  const { colors: theme, resolved } = useTheme();
  const folderContainerRef = useRef(null);
  const [folderWidth, setFolderWidth] = useState(0);
  const t = useTranslation().faqSection;

  useEffect(() => {
    const container = folderContainerRef.current;
    if (!container) return undefined;

    const measure = () => {
      const width = container.getBoundingClientRect().width;
      setFolderWidth(previous => (Math.abs(previous - width) < 1 ? previous : width));
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // The open book uses a 2.5× scene width. Scale only when its containing
  // column is narrower, so the desktop size remains unchanged.
  const folderSize = folderWidth ? Math.min(1.2, folderWidth / 450) : 1.2;

  return (
    <section id="faq" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <SectionHeading label={t.eyebrow} title={t.title}>
            <p className="body-light mt-6 max-w-[420px]">
              {t.description}
            </p>
          </SectionHeading>

          <div ref={folderContainerRef} className="mt-14 w-full">
            <div className="flex w-full justify-center">
              <Folder
                label={t.folderLabel}
                ariaLabel={t.folderAriaLabel}
                items={t.items.map(item => ({ title: item.q, description: item.a }))}
                mode="book"
                variant="solid"
                layout="spread"
                color={theme.primary}
                paperColor="#ffffff"
                tabPosition="right"
                openOn="click"
                size={folderSize}
                tilt={0.5}
                speed={1}
                bounce={0.25}
                frost={0.25}
                peek
                intro
                draggable
                zoomOnClick
                theme={resolved}
              />
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
              {t.hint}
            </p>
          </div>
        </div>

        <ol className="w-full self-start border-t border-bone/10">
          {t.items.map((item, index) => (
            <li key={item.q} className="border-b border-bone/10 py-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ash">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-[17px] font-normal leading-snug text-bone">{item.q}</h3>
              <p className="body-light mt-2 text-[15px]">{item.a}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
