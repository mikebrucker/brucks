import type { IconSvgElement } from "@hugeicons/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "~/style/utils";

const homeCardVariants = cva(
  "bg-card text-card-foreground border border-border border-l-4 border-l-theme-500 rounded-primary flex flex-col gap-2 p-3 sm:p-4 h-full outline-none transition-all duration-300 hover:bg-muted active:bg-muted active:translate-y-px focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 active:shadow-[0_2px_3px_-1px_rgb(0_0_0/0.25),0_1px_2px_-1px_rgb(0_0_0/0.15)] dark:active:shadow-[0_2px_3px_-1px_rgb(0_0_0/0.35),0_1px_2px_-1px_rgb(0_0_0/0.22)]",
  {
    variants: {
      size: {
        hero: "hover:-translate-y-1 shadow-[0_10px_16px_-3px_rgb(0_0_0/0.30),0_5px_8px_-4px_rgb(0_0_0/0.20)] dark:shadow-[0_10px_16px_-3px_rgb(0_0_0/0.45),0_5px_8px_-4px_rgb(0_0_0/0.30)] hover:shadow-[0_16px_24px_-4px_rgb(0_0_0/0.35),0_8px_12px_-5px_rgb(0_0_0/0.25)] dark:hover:shadow-[0_16px_24px_-4px_rgb(0_0_0/0.5),0_8px_12px_-5px_rgb(0_0_0/0.35)]",
        default:
          "hover:-translate-y-0.5 shadow-[0_5px_6px_-1px_rgb(0_0_0/0.25),0_3px_4px_-2px_rgb(0_0_0/0.15)] dark:shadow-[0_5px_6px_-1px_rgb(0_0_0/0.35),0_3px_4px_-2px_rgb(0_0_0/0.22)] hover:shadow-[0_9px_14px_-2px_rgb(0_0_0/0.30),0_5px_8px_-3px_rgb(0_0_0/0.20)] dark:hover:shadow-[0_9px_14px_-2px_rgb(0_0_0/0.45),0_5px_8px_-3px_rgb(0_0_0/0.30)]",
        compact:
          "hover:-translate-y-0.5 shadow-[0_3px_4px_-1px_rgb(0_0_0/0.2),0_2px_3px_-2px_rgb(0_0_0/0.12)] dark:shadow-[0_3px_4px_-1px_rgb(0_0_0/0.3),0_2px_3px_-2px_rgb(0_0_0/0.18)] hover:shadow-[0_6px_10px_-2px_rgb(0_0_0/0.25),0_3px_5px_-3px_rgb(0_0_0/0.15)] dark:hover:shadow-[0_6px_10px_-2px_rgb(0_0_0/0.38),0_3px_5px_-3px_rgb(0_0_0/0.24)]",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

type HomeCardProps = VariantProps<typeof homeCardVariants> & {
  /**
   * The card becomes its only child, the app's link (`<Link href="…" />`), with
   * the card's content put inside it. Without it the card is a button, and
   * `onClick` is what it does.
   */
  asChild?: boolean;
  children?: ReactNode;
  onClick?: () => void;
  title: string;
  titleClassName?: string;
  description?: string;
  icon: IconSvgElement;
  iconClassName?: string;
  /** Sits in the top right corner, level with the title. */
  titleBadge?: ReactNode;
  /** Sits in the bottom right corner, level with the media. */
  badge?: ReactNode;
  media?: ReactNode;
  className?: string;
};

function HomeCard({
  asChild = false,
  children,
  onClick,
  title,
  titleClassName,
  description,
  icon,
  iconClassName,
  titleBadge,
  badge,
  media,
  size = "default",
  className,
}: HomeCardProps) {
  const content = (
    <>
      <div className="flex items-center gap-2.5">
        <HugeiconsIcon
          icon={icon}
          aria-hidden
          className={cn("size-6 shrink-0 text-theme-600", iconClassName)}
        />
        <h2 className={cn("text-lg font-bold leading-tight", titleClassName)}>{title}</h2>
        {titleBadge ? <div className="ml-auto shrink-0 self-start">{titleBadge}</div> : null}
      </div>
      {description ? (
        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{description}</p>
      ) : null}
      {badge ? (
        <div className="flex items-end gap-2 mt-auto">
          {media}
          <div className="ml-auto shrink-0">{badge}</div>
        </div>
      ) : (
        media
      )}
    </>
  );

  if (asChild) {
    return (
      <Slot.Root className={cn(homeCardVariants({ size }), className)}>
        <Slot.Slottable>{children}</Slot.Slottable>
        {content}
      </Slot.Root>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(homeCardVariants({ size }), "w-full text-left cursor-pointer", className)}
    >
      {content}
    </button>
  );
}

export { HomeCard, type HomeCardProps };
