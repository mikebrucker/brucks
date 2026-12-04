import type { IconSvgElement } from "@hugeicons/react";
import { chip } from "~/style/styles";
import { cn } from "~/style/utils";
import { AppIcon } from "~/ui/components/icon";

type ChipProps = {
  text?: string;
  prefix?: string;
  icon?: IconSvgElement | string;
  slot?: "start" | "end";
  useIconThemeColor?: boolean;
  className?: string;
  prefixClassName?: string;
  iconClassName?: string;
};

export function Chip({
  text,
  prefix,
  icon,
  slot = "start",
  useIconThemeColor = false,
  className,
  prefixClassName,
  iconClassName,
}: ChipProps) {
  const iconElement = icon ? (
    <AppIcon
      icon={icon}
      className={cn("size-5 shrink-0", iconClassName)}
      useThemeColor={useIconThemeColor}
    />
  ) : null;

  return (
    <span className={cn(chip, className)}>
      {slot === "start" ? iconElement : null}
      {text || prefix ? (
        <span>
          {prefix ? <span className={prefixClassName}>{prefix}</span> : null}
          {text}
        </span>
      ) : null}
      {slot === "end" ? iconElement : null}
    </span>
  );
}
