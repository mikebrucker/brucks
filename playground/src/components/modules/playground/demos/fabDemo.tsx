"use client";

import { IceHockeyIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "brucks/style";
import { Fab, fabVariants } from "brucks/ui";
import type { VariantProps } from "class-variance-authority";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoTextArea } from "@/components/modules/playground/demoTextArea";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useLanguageStore } from "@/stores/useLanguageStore";
import type { PropOptions } from "@/types/playground";

const FabVariants: PropOptions<NonNullable<VariantProps<typeof fabVariants>["variant"]>> = {
  default: "default",
  secondary: "secondary",
  outline: "outline",
};

const FabSizes: PropOptions<NonNullable<VariantProps<typeof fabVariants>["size"]>> = {
  default: "default",
  sm: "sm",
  lg: "lg",
};

const FabPositions: PropOptions<NonNullable<VariantProps<typeof fabVariants>["position"]>> = {
  "bottom-right": "bottom-right",
  "bottom-left": "bottom-left",
  inline: "inline",
};

function FabDemo() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const [variant, setVariant] = useState(FabVariants.default);
  const [size, setSize] = useState(FabSizes.default);
  const [position, setPosition] = useState(FabPositions["bottom-right"]);
  const [visible, setVisible] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [asChild, setAsChild] = useState(false);
  const [className, setClassName] = useState("");

  const label = t(($) => $.playground.demos.fab.aria_label);
  const icon = <HugeiconsIcon icon={IceHockeyIcon} />;

  const iconCode = jsx("HugeiconsIcon", { icon: expr("IceHockeyIcon") });
  const code = printJsx(
    jsx(
      "Fab",
      omitDefaults(
        {
          asChild,
          type: asChild ? undefined : "button",
          variant,
          size,
          position,
          visible,
          disabled: asChild ? undefined : disabled,
          "aria-label": label,
          className,
        },
        {
          asChild: false,
          variant: FabVariants.default,
          size: FabSizes.default,
          position: FabPositions["bottom-right"],
          visible: true,
          disabled: false,
        },
      ),
      asChild ? jsx("Link", { to: `/${language}/fab` }, iconCode) : iconCode,
    ),
  );

  return (
    <DemoCard
      name="Fab"
      description={t(($) => $.playground.demos.fab.description)}
      code={code}
      // Load-bearing: the transform makes the box the containing block for the fixed positions.
      previewClassName="relative transform-gpu overflow-hidden"
      controls={
        <>
          <DemoSelect label="variant" options={FabVariants} value={variant} onChange={setVariant} />
          <DemoSelect label="size" options={FabSizes} value={size} onChange={setSize} />
          <DemoSelect
            label="position"
            options={FabPositions}
            value={position}
            onChange={setPosition}
          />
          <DemoSwitch label="visible" checked={visible} onCheckedChange={setVisible} />
          <DemoSwitch
            label="disabled"
            checked={disabled}
            onCheckedChange={setDisabled}
            disabled={asChild}
          />
          <DemoSwitch
            label="asChild"
            hint={t(($) => $.playground.demos.fab.as_child_hint)}
            checked={asChild}
            onCheckedChange={setAsChild}
          />
          <DemoClassName value={className} onChange={setClassName} />
          {/* What Fab merges, minus its visible/hidden classes. */}
          <DemoTextArea
            label="cn(fabVariants())"
            hint={t(($) => $.playground.demos.fab.variants_hint)}
            value={cn(fabVariants({ variant, size, position }), className)}
            rows={5}
            stacked
          />
        </>
      }
    >
      {asChild ? (
        <Fab
          asChild
          variant={variant}
          size={size}
          position={position}
          visible={visible}
          aria-label={label}
          className={className}
        >
          <Link to={`/${language}/fab`}>{icon}</Link>
        </Fab>
      ) : (
        <Fab
          type="button"
          variant={variant}
          size={size}
          position={position}
          visible={visible}
          disabled={disabled}
          aria-label={label}
          className={className}
        >
          {icon}
        </Fab>
      )}
    </DemoCard>
  );
}

export { FabDemo };
