"use client";

import { AmericanFootballIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "brucks/style";
import { Button, buttonVariants } from "brucks/ui";
import type { VariantProps } from "class-variance-authority";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { DemoTextArea } from "@/components/modules/playground/demoTextArea";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";
import { useLanguageStore } from "@/stores/useLanguageStore";
import type { PropOptions } from "@/types/playground";

const ButtonVariants: PropOptions<NonNullable<VariantProps<typeof buttonVariants>["variant"]>> = {
  default: "default",
  outline: "outline",
  secondary: "secondary",
  ghost: "ghost",
  destructive: "destructive",
  link: "link",
  keyboardModern: "keyboardModern",
  keyboard: "keyboard",
};

const ButtonSizes: PropOptions<NonNullable<VariantProps<typeof buttonVariants>["size"]>> = {
  default: "default",
  xs: "xs",
  sm: "sm",
  lg: "lg",
  icon: "icon",
  "icon-xs": "icon-xs",
  "icon-sm": "icon-sm",
  "icon-lg": "icon-lg",
};

/**
 * Playground-only: the `data-icon` the icon svg gets, which the size padding reacts to.
 * `none` leaves the icon out.
 */
const ButtonIcons: PropOptions<"none" | "inline-start" | "inline-end"> = {
  none: "none",
  "inline-start": "inline-start",
  "inline-end": "inline-end",
};

function ButtonDemo() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const [variant, setVariant] = useState(ButtonVariants.default);
  const [size, setSize] = useState(ButtonSizes.default);
  const [icon, setIcon] = useState(ButtonIcons.none);
  const [label, setLabel] = useDemoState(t(($) => $.playground.demos.button.children));
  const [asChild, setAsChild] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [className, setClassName] = useState("");

  // Icon-only sizes always show the icon and never the text, so they need an aria-label.
  // Otherwise the visible text is the name, and the aria-label only steps in when it is emptied.
  const isIconOnly = size.startsWith("icon");
  const ariaLabel =
    !isIconOnly && label.trim() !== "" ? undefined : t(($) => $.playground.aria.demo_button);
  const dataIcon = isIconOnly || icon === ButtonIcons.none ? undefined : icon;
  const iconAtEnd = dataIcon === ButtonIcons["inline-end"];
  const iconElement =
    isIconOnly || dataIcon ? (
      <HugeiconsIcon icon={AmericanFootballIcon} data-icon={dataIcon} aria-hidden="true" />
    ) : null;
  const content = (
    <>
      {iconAtEnd ? null : iconElement}
      {isIconOnly ? null : label}
      {iconAtEnd ? iconElement : null}
    </>
  );

  const iconCode =
    isIconOnly || dataIcon
      ? jsx("HugeiconsIcon", {
          icon: expr("AmericanFootballIcon"),
          "data-icon": dataIcon,
          "aria-hidden": "true",
        })
      : null;
  const contentCode = [
    iconAtEnd ? null : iconCode,
    isIconOnly ? null : label,
    iconAtEnd ? iconCode : null,
  ];
  const code = printJsx(
    jsx(
      "Button",
      omitDefaults(
        {
          asChild,
          type: asChild ? undefined : "button",
          variant,
          size,
          disabled: asChild ? undefined : disabled,
          "aria-invalid": invalid || undefined,
          "aria-label": ariaLabel,
          className,
        },
        {
          asChild: false,
          variant: ButtonVariants.default,
          size: ButtonSizes.default,
          disabled: false,
        },
      ),
      ...(asChild ? [jsx("Link", { to: `/${language}/button` }, ...contentCode)] : contentCode),
    ),
  );

  return (
    <DemoCard
      name="Button"
      description={t(($) => $.playground.demos.button.description)}
      code={code}
      controls={
        <>
          <DemoSelect
            label="variant"
            options={ButtonVariants}
            value={variant}
            onChange={setVariant}
          />
          <DemoSelect label="size" options={ButtonSizes} value={size} onChange={setSize} />
          <DemoSelect
            label="data-icon"
            hint={t(($) => $.playground.demos.button.data_icon_hint)}
            options={ButtonIcons}
            value={icon}
            disabled={isIconOnly}
            onChange={setIcon}
          />
          <DemoText label="children" value={label} disabled={isIconOnly} onChange={setLabel} />
          <DemoSwitch label="asChild" checked={asChild} onCheckedChange={setAsChild} />
          {/* A link has no disabled state: the styles key off the native :disabled. */}
          <DemoSwitch
            label="disabled"
            checked={disabled}
            disabled={asChild}
            onCheckedChange={setDisabled}
          />
          <DemoSwitch label="aria-invalid" checked={invalid} onCheckedChange={setInvalid} />
          <DemoClassName value={className} onChange={setClassName} />
          <DemoTextArea
            label="cn(buttonVariants())"
            hint={t(($) => $.playground.demos.button.variants_hint)}
            value={cn(buttonVariants({ variant, size, className }))}
            rows={6}
            stacked
          />
        </>
      }
    >
      {asChild ? (
        <Button
          asChild
          variant={variant}
          size={size}
          aria-invalid={invalid || undefined}
          aria-label={ariaLabel}
          className={className}
        >
          <Link to={`/${language}/button`}>{content}</Link>
        </Button>
      ) : (
        <Button
          type="button"
          variant={variant}
          size={size}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-label={ariaLabel}
          className={className}
        >
          {content}
        </Button>
      )}
    </DemoCard>
  );
}

export { ButtonDemo };
