"use client";

import { useDisclosure } from "brucks/blucks";
import { AlertDialog, Button } from "brucks/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoText } from "@/components/modules/playground/demoText";
import { DemoTextArea } from "@/components/modules/playground/demoTextArea";
import { expr, jsx, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

function AlertDialogDemo() {
  const { t } = useTranslation();
  const dialog = useDisclosure();
  const [title, setTitle] = useDemoState(t(($) => $.playground.demos.alert_dialog.title));
  const [text, setText] = useDemoState(t(($) => $.playground.demos.alert_dialog.text));
  const [actionLabel, setActionLabel] = useDemoState(
    t(($) => $.playground.demos.alert_dialog.action),
  );
  const [cancelLabel, setCancelLabel] = useDemoState(
    t(($) => $.playground.demos.alert_dialog.cancel),
  );
  const [className, setClassName] = useState("");
  const [actions, setActions] = useState(0);
  const [closes, setCloses] = useState(0);

  const code = printJsx(
    jsx("AlertDialog", {
      open: expr("open"),
      onClose: expr("() => setOpen(false)"),
      onAction: expr("deletePlaylist"),
      title,
      text,
      actionLabel,
      cancelLabel,
      className,
    }),
  );

  return (
    <DemoCard
      name="AlertDialog"
      description={t(($) => $.playground.demos.alert_dialog.description)}
      code={code}
      controls={
        <>
          <DemoText label="title" value={title} onChange={setTitle} stacked />
          <DemoTextArea label="text" value={text} onChange={setText} stacked />
          <DemoText label="actionLabel" value={actionLabel} onChange={setActionLabel} />
          <DemoText label="cancelLabel" value={cancelLabel} onChange={setCancelLabel} />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      <div className="flex flex-col items-center gap-3">
        <Button type="button" variant="outline" onClick={dialog.open}>
          {t(($) => $.playground.demos.alert_dialog.trigger)}
        </Button>
        {/* The action bumps both: onAction runs first, then the dialog closes through onClose. */}
        <output className="flex gap-4 font-mono text-sm text-muted-foreground">
          <span>{`onAction ×${actions}`}</span>
          <span>{`onClose ×${closes}`}</span>
        </output>
      </div>
      <AlertDialog
        open={dialog.isOpen}
        onClose={() => {
          setCloses((count) => count + 1);
          dialog.close();
        }}
        onAction={() => setActions((count) => count + 1)}
        title={title}
        text={text}
        actionLabel={actionLabel}
        cancelLabel={cancelLabel}
        className={className}
      />
    </DemoCard>
  );
}

export { AlertDialogDemo };
