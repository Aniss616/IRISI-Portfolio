import TechHeading from "../components/TechHeading.jsx";
import { linkProps } from "../router.js";

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-36 pb-24 md:pt-44">
      <p className="eyebrow">Page introuvable</p>
      <TechHeading
        as="h1"
        text="Cette page n’existe pas."
        size="clamp(2rem, 4.6vw, 3.4rem)"
        className="mt-6 max-w-[760px] text-bone"
      />
      <a className="ghost-link mt-10 inline-flex" {...linkProps("/")}>
        ← Retour à l’accueil
      </a>
    </section>
  );
}
