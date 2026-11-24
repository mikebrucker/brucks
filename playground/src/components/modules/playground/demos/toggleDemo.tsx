"use client";

import { PowerIcon } from "@hugeicons/core-free-icons";
import { Toggle, type toggleVariants } from "brucks/ui";
import type { VariantProps } from "class-variance-authority";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";
import type { PropOptions } from "@/types/playground";

/**
 * Exported for the ToggleGroup demo: the group shares the toggle variant and
 * size and pushes both down to its items, so both demos drive the same maps.
 */
const ToggleVariants: PropOptions<NonNullable<VariantProps<typeof toggleVariants>["variant"]>> = {
  default: "default",
  outline: "outline",
};

const ToggleSizes: PropOptions<NonNullable<VariantProps<typeof toggleVariants>["size"]>> = {
  default: "default",
  xs: "xs",
  sm: "sm",
  lg: "lg",
  icon: "icon",
  "icon-xs": "icon-xs",
  "icon-sm": "icon-sm",
  "icon-lg": "icon-lg",
};

function ToggleDemo() {
  const { t } = useTranslation();
  const [variant, setVariant] = useState(ToggleVariants.outline);
  const [size, setSize] = useState(ToggleSizes.default);
  const [label, setLabel] = useDemoState(t(($) => $.playground.demos.toggle.children));
  const [pressed, setPressed] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [className, setClassName] = useState("");
  const [iconClassName, setIconClassName] = useState("");

  // Icon sizes drop the text, so it names the toggle instead. An emptied field falls back to the default.
  const showsText = !size.startsWith("icon") && label.trim() !== "";
  const name = label.trim() || t(($) => $.playground.demos.toggle.children);

  const code = printJsx(
    jsx(
      "Toggle",
      omitDefaults(
        {
          icon: expr("PowerIcon"),
          variant,
          size,
          pressed,
          onPressedChange: expr("setPressed"),
          disabled,
          "aria-label": showsText ? undefined : name,
          className,
          iconClassName,
        },
        { variant: ToggleVariants.default, size: ToggleSizes.default, disabled: false },
      ),
      showsText ? label : null,
    ),
  );

  return (
    <DemoCard
      name="Toggle"
      description={t(($) => $.playground.demos.toggle.description)}
      code={code}
      controls={
        <>
          <DemoSelect
            label="variant"
            options={ToggleVariants}
            value={variant}
            onChange={setVariant}
          />
          <DemoSelect label="size" options={ToggleSizes} value={size} onChange={setSize} />
          <DemoText label="children" value={label} onChange={setLabel} />
          <DemoSwitch label="pressed" checked={pressed} onCheckedChange={setPressed} />
          <DemoSwitch label="disabled" checked={disabled} onCheckedChange={setDisabled} />
          <DemoClassNames
            items={[
              { label: "className", value: className, onChange: setClassName },
              { label: "iconClassName", value: iconClassName, onChange: setIconClassName },
            ]}
          />
        </>
      }
    >
      <Toggle
        icon={PowerIcon}
        variant={variant}
        size={size}
        pressed={pressed}
        disabled={disabled}
        onPressedChange={setPressed}
        aria-label={showsText ? undefined : name}
        className={className}
        iconClassName={iconClassName}
      >
        {showsText ? label : null}
      </Toggle>
    </DemoCard>
  );
}

export { ToggleDemo, ToggleSizes, ToggleVariants };
