"use client";

import { Note } from "brucks/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoTextArea } from "@/components/modules/playground/demoTextArea";
import { jsx, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

function NoteDemo() {
  const { t } = useTranslation();
  const [text, setText] = useDemoState(t(($) => $.playground.demos.note.text));
  const [className, setClassName] = useState("");

  return (
    <DemoCard
      name="Note"
      description={t(($) => $.playground.demos.note.description)}
      code={printJsx(jsx("Note", { text, className }))}
      controls={
        <>
          <DemoTextArea label="text" value={text} stacked onChange={setText} />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      <Note text={text} className={className} />
    </DemoCard>
  );
}

export { NoteDemo };
