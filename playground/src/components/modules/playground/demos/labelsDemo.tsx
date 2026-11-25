"use client";

import { useDisclosure } from "brucks/blucks";
import { cn } from "brucks/style";
import {
  type BrucksLabels,
  BrucksProvider,
  Button,
  defaultLabels,
  Modal,
  useBrucksLabels,
} from "brucks/ui";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

const labelKeys: Array<keyof BrucksLabels> = [
  "close",
  "dialog",
  "menu",
  "dragToReorder",
  "reorderAnnouncement",
  "notification",
  "notifications",
  "dragInstructions",
  "scrollToTop",
  "skipToContent",
  "loading",
];

/** Sample values for the one label that is a function. */
const announcement = { item: "Soilwork", position: 2, total: 3 };

const readLabel = (labels: BrucksLabels, key: keyof BrucksLabels) => {
  const label = labels[key];
  return typeof label === "function" ? label(announcement) : label;
};

function LabelsDemo() {
  const { t } = useTranslation();
  const labels = useBrucksLabels();
  const [close, setClose] = useDemoState(t(($) => $.playground.demos.labels.close_override));
  // A key set to undefined would replace the default as well, so an empty field leaves it out.
  const nestedLabels = close === "" ? {} : { close };

  return (
    <DemoCard
      name="BrucksProvider"
      description={t(($) => $.playground.demos.labels.description)}
      code={printJsx(jsx("BrucksProvider", { labels: nestedLabels }, expr("/* … */")))}
      controls={
        <DemoText
          label="close"
          hint={t(($) => $.playground.demos.labels.close_hint)}
          value={close}
          onChange={setClose}
        />
      }
    >
      <div className="flex w-full flex-col items-start gap-4">
        <LabelsTable
          caption={t(($) => $.playground.demos.labels.outer)}
          columns={[
            { header: "defaultLabels", labels: defaultLabels },
            { header: "useBrucksLabels()", labels },
          ]}
        />
        <BrucksProvider labels={nestedLabels}>
          <NestedLabels />
        </BrucksProvider>
      </div>
    </DemoCard>
  );
}

/** Rendered inside the nested provider, so useBrucksLabels() reads that one. */
function NestedLabels() {
  const { t } = useTranslation();
  const labels = useBrucksLabels();
  const modal = useDisclosure();

  return (
    <>
      <LabelsTable
        caption={t(($) => $.playground.demos.labels.nested)}
        columns={[{ header: "useBrucksLabels()", labels }]}
      />
      <Button type="button" variant="outline" onClick={modal.open}>
        {t(($) => $.playground.demos.labels.modal_trigger)}
      </Button>
      <Modal
        open={modal.isOpen}
        onClose={modal.close}
        showClose
        className="bg-background rounded-primary max-w-sm w-full"
      >
        <p className="px-4 pb-4 text-sm">
          {t(($) => $.playground.demos.labels.modal_body, {
            close: labels.close,
            dialog: labels.dialog,
          })}
        </p>
      </Modal>
    </>
  );
}

interface LabelsTableProps {
  caption: string;
  columns: Array<{ header: string; labels: BrucksLabels }>;
}

function LabelsTable({ caption, columns }: LabelsTableProps) {
  const { t } = useTranslation();
  const cell = "py-1.5 pr-3 align-top";

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="pb-1.5 text-left text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className={cn(cell, "font-medium")}>
              {t(($) => $.playground.demos.labels.key)}
            </th>
            {columns.map((column) => (
              <th key={column.header} scope="col" className={cn(cell, "font-mono font-medium")}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labelKeys.map((key) => (
            <tr key={key} className="border-b border-border last:border-b-0">
              <th scope="row" className={cn(cell, "font-mono font-medium")}>
                {key}
              </th>
              {columns.map((column) => (
                <td key={column.header} className={cell}>
                  {readLabel(column.labels, key)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { LabelsDemo };
