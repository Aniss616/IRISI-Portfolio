import TechText from "./TechText/TechText.jsx";
import { useTheme } from "../lib/useTheme.js";

// 1.45em par ligne : la taille de rendu de TechText (fit sur height*0.66)
// retombe donc sur le font-size CSS, sans mesure JS.
const BLOCK = 1.45; // hauteur du canvas par ligne, en em
const INK = 0.94; // hauteur d'encre approx. par ligne, en em

export default function TechHeading({
  as: Tag = "h2",
  text,
  size = "clamp(1.75rem, 3.9vw, 3rem)",
  labels = false,
  className = "",
  style,
}) {
  const { colors: theme } = useTheme();
  const count = text.split("\n").length;
  // Le canvas centre l'encre : on lui laisse sa hauteur et on la remonte, pour
  // que la boîte du titre ne garde que la hauteur réellement dessinée.
  const block = BLOCK * count;
  const ink = INK * count + 0.06;
  const lift = (block - ink) / 2;
  return (
    <Tag
      className={className}
      style={{ fontSize: size, height: `${ink}em`, position: "relative", ...style }}
    >
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      <span
        aria-hidden="true"
        className="block"
        style={{ height: `${block}em`, position: "relative", top: `-${lift}em` }}
      >
        <TechText
          text={text}
          fontSize={400}
          fontWeight={400}
          letterSpacing={-0.045}
          align="left"
          inset={0}
          color="currentColor"
          accentColor={theme.primary}
          reach={180}
          softness={0.7}
          dashLength={4}
          dashGap={3}
          strokeWidth={1.25}
          lineStyle="dashed"
          reveal="letter"
          specks={10}
          selection
          labels={labels}
          draggable
          bounce={0.4}
          sweep={false}
          speed={1}
          clickKick
          intro="none"
          guides={false}
        />
      </span>
    </Tag>
  );
}
