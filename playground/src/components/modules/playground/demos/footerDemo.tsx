"use client";

import { Footer } from "brucks/blucks";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

const lines = Array.from({ length: 20 }, (_, index) => index + 1);

function FooterDemo() {
  const { t } = useTranslation();
  const [text, setText] = useDemoState(t(($) => $.playground.demos.footer.text));
  const [sticky, setSticky] = useState(true);
  const [className, setClassName] = useState("");

  return (
    <DemoCard
      name="Footer"
      description={t(($) => $.playground.demos.footer.description)}
      code={printJsx(jsx("Footer", omitDefaults({ sticky, className }, { sticky: false }), text))}
      previewClassName="overflow-hidden p-0"
      controls={
        <>
          <DemoText label="children" value={text} onChange={setText} stacked />
          <DemoSwitch
            label="sticky"
            hint={t(($) => $.playground.demos.footer.sticky_hint)}
            checked={sticky}
            onCheckedChange={setSticky}
          />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      <section
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling box has to be focusable to scroll by keyboard
        tabIndex={0}
        aria-label={t(($) => $.playground.demos.footer.region)}
        className="flex h-48 w-full flex-col overflow-y-auto outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset"
      >
        <div className="flex flex-col gap-1 p-4 text-sm text-muted-foreground">
          {lines.map((number) => (
            <p key={number}>{t(($) => $.playground.demos.footer.line, { number })}</p>
          ))}
        </div>
        <Footer sticky={sticky} className={className}>
          {text}
        </Footer>
      </section>
    </DemoCard>
  );
}

export { FooterDemo };
