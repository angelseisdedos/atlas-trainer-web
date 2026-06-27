import { ATLAS_BADGE } from "@/content/atlasVersion";

type Variant = "atlas" | "frozen" | "neutral";

type Props = {
  /** Texto a mostrar. Si se omite y variant="atlas", usa el badge global del Atlas. */
  label?: string;
  variant?: Variant;
  title?: string;
};

/**
 * StatusBadge — muestra el estado del Atlas o de una pieza.
 * Por defecto (variant="atlas") muestra: "Atlas v2.1 · provisional · no validado · no publicable".
 */
export function StatusBadge({ label, variant = "atlas", title }: Props) {
  const text = label ?? (variant === "atlas" ? ATLAS_BADGE : "");
  const cls =
    variant === "frozen" ? "badge badge--frozen" : variant === "neutral" ? "badge badge--neutral" : "badge";
  return (
    <span className={cls} title={title ?? text}>
      {text}
    </span>
  );
}
