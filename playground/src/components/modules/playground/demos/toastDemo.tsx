"use client";

import { useDisclosure } from "brucks/blucks";
import { Button, Toast } from "brucks/ui";
import { type ComponentProps, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoNumber } from "@/components/modules/playground/demoNumber";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";
import type { PropOptions } from "@/types/playground";

const ToastVariants: PropOptions<NonNullable<ComponentProps<typeof Toast>["variant"]>> = {
  default: "default",
  error: "error",
};

/** setTimeout's ceiling: Radix hands the duration to it, and a longer one fires at once. */
const maxDuration = 2147483647;

function ToastDemo() {
  const { t } = useTranslation();
  const toast = useDisclosure();
  const [variant, setVariant] = useState(ToastVariants.default);
  const [text, setText] = useDemoState(t(($) => $.playground.demos.toast.text));
  const [duration, setDuration] = useState(5000);
  const [className, setClassName] = useState("");
  // The duration the toast opened with. Radix restarts the timer whenever it changes, so passing the
  // field straight through would close an open toast after the first digit typed (1 ms).
  const [shownDuration, setShownDuration] = useState(duration);

  const show = () => {
    if (toast.isOpen) return;
    setShownDuration(duration);
    toast.open();
  };

  const code = printJsx(
    jsx(
      "Toast",
      omitDefaults(
        {
          open: expr("open"),
          onOpenChange: expr("setOpen"),
          text,
          variant,
          duration,
          className,
        },
        { variant: ToastVariants.default, duration: 5000 },
      ),
    ),
  );

  return (
    <DemoCard
      name="Toast"
      description={t(($) => $.playground.demos.toast.description)}
      code={code}
      controls={
        <>
          <DemoSelect
            label="variant"
            options={ToastVariants}
            value={variant}
            onChange={setVariant}
          />
          <DemoText label="text" value={text} onChange={setText} />
          <DemoNumber
            label="duration"
            hint={`${t(($) => $.playground.milliseconds)}, ${t(($) => $.playground.demos.toast.duration_hint)}`}
            value={duration}
            onChange={setDuration}
            min={0}
            max={maxDuration}
            step={500}
          />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      <Button type="button" variant="outline" onClick={show}>
        {t(($) => $.playground.demos.toast.trigger)}
      </Button>
      <Toast
        open={toast.isOpen}
        onOpenChange={(next) => {
          if (!next) toast.close();
        }}
        text={text}
        variant={variant}
        duration={shownDuration}
        className={className}
      />
    </DemoCard>
  );
}

export { ToastDemo };
