import TechHeading from "./TechHeading.jsx";

export default function SectionHeading({ label, title, size, children, className = "" }) {
  return (
    <div className={className}>
      <p className="eyebrow">{label}</p>
      <TechHeading text={title} size={size} className="mt-5 max-w-[720px] text-bone" />
      {children}
    </div>
  );
}
