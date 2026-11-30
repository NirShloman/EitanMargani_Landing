type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "right";
  dark?: boolean;
};
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "right",
  dark = false,
}: SectionHeaderProps) {
  return (
    <div
      className={`section-heading ${align === "center" ? "centered" : ""} ${dark ? "on-dark" : ""}`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
