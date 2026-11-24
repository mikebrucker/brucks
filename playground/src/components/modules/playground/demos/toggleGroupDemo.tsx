"use client";

import { AmericanFootballIcon, BaseballBatIcon, IceHockeyIcon } from "@hugeicons/core-free-icons";
import { ToggleGroup, ToggleGroupItem } from "brucks/ui";
import { type ComponentProps, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { ToggleSizes, ToggleVariants } from "@/components/modules/playground/demos/toggleDemo";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import type { PropOptions } from "@/types/playground";

const ToggleGroupTypes: PropOptions<NonNullable<ComponentProps<typeof ToggleGroup>["type"]>> = {
  single: "single",
  multiple: "multiple",
};

/** Playground-only: `inherit` leaves the item's variant unset, so it takes the group's. */
const LastItemVariants = { inherit: "inherit", ...ToggleVariants } as const;
type LastItemVariant = keyof typeof LastItemVariants;

function ToggleGroupDemo() {
  const { t } = useTranslation();
  const [type, setType] = useState(ToggleGroupTypes.single);
  const [variant, setVariant] = useState(ToggleVariants.outline);
  const [size, setSize] = useState(ToggleSizes["icon-lg"]);
  const [lastItemVariant, setLastItemVariant] = useState<LastItemVariant>(LastItemVariants.inherit);
  const [single, setSingle] = useState("football");
  const [multiple, setMultiple] = useState<Array<string>>(["football"]);
  const [disabled, setDisabled] = useState(false);
  const [itemDisabled, setItemDisabled] = useState(false);
  const [className, setClassName] = useState("");

  const isIconOnly = size.startsWith("icon");

  const items = [
    {
      value: "football",
      icon: AmericanFootballIcon,
      iconName: "AmericanFootballIcon",
      label: t(($) => $.playground.demos.toggle_group.football),
    },
    {
      value: "hockey",
      icon: IceHockeyIcon,
      iconName: "IceHockeyIcon",
      label: t(($) => $.playground.demos.toggle_group.hockey),
    },
    {
      value: "baseball",
      icon: BaseballBatIcon,
      iconName: "BaseballBatIcon",
      label: t(($) => $.playground.demos.toggle_group.baseball),
    },
  ];
  // The item overrides go on the third item, which is also the last.
  const last = items.length - 1;

  const children = items.map((item, index) => (
    <ToggleGroupItem
      key={item.value}
      value={item.value}
      icon={item.icon}
      iconClassName="size-5"
      variant={
        index === last && lastItemVariant !== LastItemVariants.inherit ? lastItemVariant : undefined
      }
      disabled={index === last ? itemDisabled : undefined}
      aria-label={isIconOnly ? item.label : undefined}
    >
      {isIconOnly ? null : item.label}
    </ToggleGroupItem>
  ));

  const ariaLabel = t(($) => $.playground.demos.toggle_group.aria_label);
  const isSingle = type === ToggleGroupTypes.single;
  const code = printJsx(
    jsx(
      "ToggleGroup",
      omitDefaults(
        {
          type,
          value: isSingle ? single : multiple,
          onValueChange: expr(isSingle ? "setSport" : "setSports"),
          variant,
          size,
          disabled,
          "aria-label": ariaLabel,
          className,
        },
        { variant: ToggleVariants.default, size: ToggleSizes.default, disabled: false },
      ),
      ...items.map((item, index) =>
        jsx(
          "ToggleGroupItem",
          {
            value: item.value,
            icon: expr(item.iconName),
            iconClassName: "size-5",
            variant:
              index === last && lastItemVariant !== LastItemVariants.inherit
                ? lastItemVariant
                : undefined,
            disabled: (index === last && itemDisabled) || undefined,
            "aria-label": isIconOnly ? item.label : undefined,
          },
          isIconOnly ? null : item.label,
        ),
      ),
    ),
  );

  return (
    <DemoCard
      name="ToggleGroup"
      description={t(($) => $.playground.demos.toggle_group.description)}
      code={code}
      controls={
        <>
          <DemoSelect label="type" options={ToggleGroupTypes} value={type} onChange={setType} />
          <DemoSelect
            label="variant"
            options={ToggleVariants}
            value={variant}
            onChange={setVariant}
          />
          <DemoSelect label="size" options={ToggleSizes} value={size} onChange={setSize} />
          <DemoSelect
            label="ToggleGroupItem variant"
            hint={t(($) => $.playground.demos.toggle_group.last_item_variant_hint)}
            options={LastItemVariants}
            value={lastItemVariant}
            onChange={setLastItemVariant}
          />
          <DemoSwitch label="disabled" checked={disabled} onCheckedChange={setDisabled} />
          <DemoSwitch
            label="ToggleGroupItem disabled"
            hint={t(($) => $.playground.demos.toggle_group.item_disabled_hint)}
            checked={itemDisabled}
            onCheckedChange={setItemDisabled}
          />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      {isSingle ? (
        <ToggleGroup
          type="single"
          variant={variant}
          size={size}
          disabled={disabled}
          value={single}
          onValueChange={setSingle}
          aria-label={ariaLabel}
          className={className}
        >
          {children}
        </ToggleGroup>
      ) : (
        <ToggleGroup
          type="multiple"
          variant={variant}
          size={size}
          disabled={disabled}
          value={multiple}
          onValueChange={setMultiple}
          aria-label={ariaLabel}
          className={className}
        >
          {children}
        </ToggleGroup>
      )}
    </DemoCard>
  );
}

export { ToggleGroupDemo };
