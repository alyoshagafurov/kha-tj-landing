import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
};

/** Consistent eyebrow + serif title block used across sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <Reveal>
        <span className={cn("eyebrow", light && "text-rosegold-soft")}>{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={cn(
            "heading-display text-4xl sm:text-5xl lg:text-[3.6rem]",
            align === "center" ? "max-w-3xl" : "max-w-2xl",
            light && "text-cream-50",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "max-w-xl text-base leading-relaxed text-pretty sm:text-lg",
              align === "center" && "mx-auto",
              light ? "text-cream-200/80" : "text-espresso-soft",
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
