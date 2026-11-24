import { cn } from "brucks/style";
import { flagMap, type Language } from "@/i18n/config";

type FlagProps = {
  language: Language;
  className?: string;
};

// Both flags are 3:2 and sized off the font-size, so callers keep using text-* utilities.
export function Flag({ language, className }: FlagProps) {
  return (
    <img
      src={flagMap[language]}
      alt=""
      aria-hidden
      width={900}
      height={600}
      className={cn("h-[1em] w-auto", className)}
    />
  );
}
