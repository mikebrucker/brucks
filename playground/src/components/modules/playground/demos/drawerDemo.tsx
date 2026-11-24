"use client";

import { useDisclosure } from "brucks/blucks";
import { type Side, Sides } from "brucks/style";
import { Button, Drawer, useBrucksLabels } from "brucks/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

function DrawerDemo() {
  const { t } = useTranslation();
  const labels = useBrucksLabels();
  const drawer = useDisclosure();
  const [side, setSide] = useState<Side>(Sides.right);
  const [title, setTitle] = useDemoState(t(($) => $.playground.demos.drawer.title));
  const [classNames, setClassNames] = useState("");

  const code = printJsx(
    jsx(
      "Drawer",
      omitDefaults(
        {
          open: expr("open"),
          onClose: expr("() => setOpen(false)"),
          side,
          title: title || undefined,
          classNames,
        },
        { side: Sides.right },
      ),
      expr("/* … */"),
    ),
  );

  return (
    <DemoCard
      name="Drawer"
      description={t(($) => $.playground.demos.drawer.description)}
      code={code}
      controls={
        <>
          <DemoSelect label="side" options={Sides} value={side} onChange={setSide} />
          <DemoText
            label="title"
            hint={t(($) => $.playground.demos.drawer.title_hint)}
            value={title}
            onChange={setTitle}
          />
          <DemoClassName label="classNames" value={classNames} onChange={setClassNames} />
        </>
      }
    >
      <Button type="button" variant="outline" onClick={drawer.open}>
        {t(($) => $.playground.demos.drawer.trigger)}
      </Button>
      <Drawer
        open={drawer.isOpen}
        onClose={drawer.close}
        side={side}
        classNames={classNames}
        title={title || undefined}
      >
        <div className="flex flex-col gap-3 p-4">
          {/* The same words the drawer is named by, fallback included. */}
          <p className="text-lg font-semibold">{title || labels.menu}</p>
          <p className="text-sm text-muted-foreground">
            {t(($) => $.playground.demos.drawer.body)}
          </p>
          <Button type="button" variant="outline" onClick={drawer.close}>
            {t(($) => $.playground.close)}
          </Button>
        </div>
      </Drawer>
    </DemoCard>
  );
}

export { DrawerDemo };
