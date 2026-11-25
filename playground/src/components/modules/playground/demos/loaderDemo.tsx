"use client";

import { Loader } from "brucks/blucks";
import { Accents, cn } from "brucks/style";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

/** Playground-only: a text colour for `className`, since the bars are drawn in currentColor. */
const LoaderColors = { none: "none", white: "white", black: "black", ...Accents } as const;
type LoaderColor = keyof typeof LoaderColors;

/** Whole class names, so Tailwind finds every one of them in this file and generates it. */
const loaderColorClasses: Record<LoaderColor, string> = {
  none: "",
  white: "text-white",
  black: "text-black",
  red: "text-red-500",
  orange: "text-orange-500",
  amber: "text-amber-500",
  yellow: "text-yellow-500",
  lime: "text-lime-500",
  green: "text-green-500",
  emerald: "text-emerald-500",
  teal: "text-teal-500",
  cyan: "text-cyan-500",
  sky: "text-sky-500",
  blue: "text-blue-500",
  indigo: "text-indigo-500",
  violet: "text-violet-500",
  purple: "text-purple-500",
  fuchsia: "text-fuchsia-500",
  pink: "text-pink-500",
  rose: "text-rose-500",
  slate: "text-slate-500",
  gray: "text-gray-500",
  zinc: "text-zinc-500",
  neutral: "text-neutral-500",
  stone: "text-stone-500",
  mauve: "text-mauve-500",
  olive: "text-olive-500",
  mist: "text-mist-500",
  taupe: "text-taupe-500",
  eagle: "text-eagle-500",
  kelly: "text-kelly-500",
  flyer: "text-flyer-500",
  phantom: "text-phantom-500",
  phillie: "text-phillie-500",
  maroon: "text-maroon-500",
  sixer: "text-sixer-500",
};

function LoaderDemo() {
  const { t } = useTranslation();
  const [color, setColor] = useState<LoaderColor>(LoaderColors.none);
  const [label, setLabel] = useDemoState(t(($) => $.playground.demos.loader.label));
  const [isOpen, setIsOpen] = useState(true);
  const [fullScreen, setFullScreen] = useState(false);
  const [transparentBg, setTransparentBg] = useState(false);
  const [clickable, setClickable] = useState(false);
  const [className, setClassName] = useState("");

  const loaderClassName = cn(loaderColorClasses[color], className);
  const labelProp = label.trim() === "" ? undefined : label;
  const code = printJsx(
    jsx("Loader", {
      isOpen,
      className: loaderClassName,
      fullScreen: fullScreen || undefined,
      transparentBg: (fullScreen && transparentBg) || undefined,
      label: labelProp,
      onClick: clickable ? expr("() => setLoading(false)") : undefined,
    }),
  );

  return (
    <DemoCard
      name="Loader"
      description={t(($) => $.playground.demos.loader.description)}
      code={code}
      // Load-bearing: the transform makes the box the containing block for the fullScreen overlay.
      previewClassName="relative transform-gpu overflow-hidden"
      controls={
        <>
          <DemoSelect
            label="text-{color}-500"
            hint={t(($) => $.playground.demo_only)}
            options={LoaderColors}
            value={color}
            onChange={setColor}
          />
          <DemoText
            label="label"
            hint={t(($) => $.playground.demos.loader.label_hint)}
            value={label}
            onChange={setLabel}
          />
          <DemoSwitch label="isOpen" checked={isOpen} onCheckedChange={setIsOpen} />
          <DemoSwitch label="fullScreen" checked={fullScreen} onCheckedChange={setFullScreen} />
          <DemoSwitch
            label="transparentBg"
            checked={transparentBg}
            onCheckedChange={setTransparentBg}
            disabled={!fullScreen}
          />
          <DemoSwitch
            label="onClick"
            hint={t(($) => $.playground.demos.loader.on_click_hint)}
            checked={clickable}
            onCheckedChange={setClickable}
          />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      <Loader
        isOpen={isOpen}
        className={loaderClassName}
        fullScreen={fullScreen}
        transparentBg={transparentBg}
        label={labelProp}
        onClick={clickable ? () => setIsOpen(false) : undefined}
      />
    </DemoCard>
  );
}

export { LoaderDemo };
