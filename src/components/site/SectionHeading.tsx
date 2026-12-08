import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Use on navy backgrounds. */
  onDark?: boolean;
  className?: string;
}

// Shared heading block: small gold label, large serif title, optional intro line.
export function SectionHeading({
  eyebrow,
  title,
  description,
  onDark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      <p
        className={cn(
          "text-xs font-semibold uppercase tracking-[0.3em]",
          onDark ? "text-gold" : "text-gold-deep",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 text-4xl font-semibold leading-tight text-balance sm:text-5xl",
          onDark ? "text-primary-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      <div className="mx-auto mt-5 h-px w-24 bg-gradient-gold" />
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            onDark ? "text-primary-foreground/75" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
