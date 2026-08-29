type SectionBackground =
  | { type: "image"; src: string; alt?: string; priority?: boolean }
  | { type: "video"; src: string; poster?: string };

export function Section({
  children,
  divider = false,
  className = "",
  background,
  overlay = true,
  pad = "lg",
}: {
  children: React.ReactNode;
  divider?: boolean;
  className?: string;
  background?: SectionBackground;
  overlay?: boolean;
  /** Vertical padding applied to the inner content column.
   *  "lg" = --space-7 (default), "md" = --space-5, "sm" = --space-4, "none" = 0 */
  pad?: "lg" | "md" | "sm" | "none";
}) {
  const padMap = {
    lg: "var(--space-7)",
    md: "var(--space-5)",
    sm: "var(--space-4)",
    none: "0",
  } as const;

  return (
    <section
      className={[
        "band",
        divider ? "band-divider" : "",
        background ? "band-media" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {background ? (
        <div className='band-bg' aria-hidden='true'>
          {background.type === "image" ? (
            <img
              src={background.src}
              alt={background.alt ?? ""}
              loading={background.priority ? "eager" : "lazy"}
              fetchPriority={background.priority ? "high" : "auto"}
            />
          ) : (
            <video
              src={background.src}
              poster={background.poster}
              autoPlay
              muted
              loop
              playsInline
            />
          )}
          {overlay ? <div className='band-overlay' /> : null}
        </div>
      ) : null}
      <div className='inner' style={{ paddingBlock: padMap[pad] }}>
        {children}
      </div>
    </section>
  );
}
