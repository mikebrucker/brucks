"use client";

import { cn } from "brucks/style";
import { SortableList } from "brucks/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { expr, jsx, printJsx } from "@/components/modules/playground/jsxCode";

type Item = { id: string; label: string };

/** Short ids, so the announcement's fallback to the id is easy to tell apart from the label. */
const initialItems: Array<Item> = [
  { id: "a", label: "Between the Buried and Me" },
  { id: "b", label: "The Schoenberg Automaton" },
  { id: "c", label: "Soilwork" },
];

const builtInClassName = "w-full";
const rowClassName = "flex items-center gap-2 rounded-secondary bg-card px-3 py-2 text-sm";
const positionClassName = "font-mono text-muted-foreground";

const renderItemCode = expr(`(band, index) => (
  <div className="${rowClassName}">
    <span className="${positionClassName}">{index + 1}</span>
    {band.label}
  </div>
)`);

function SortableListDemo() {
  const { t } = useTranslation();
  const [items, setItems] = useState<Array<Item>>(initialItems);
  const [withItemLabel, setWithItemLabel] = useState(true);
  const [extraClassName, setExtraClassName] = useState("");
  const className = cn(builtInClassName, extraClassName);

  const code = printJsx(
    jsx("SortableList", {
      items,
      onChange: expr("setBands"),
      itemLabel: withItemLabel ? expr("(band) => band.label") : undefined,
      renderItem: renderItemCode,
      className,
    }),
  );

  return (
    <DemoCard
      name="SortableList"
      description={t(($) => $.playground.demos.sortable_list.description)}
      code={code}
      controls={
        <>
          <DemoSwitch
            label="itemLabel"
            hint={t(($) => $.playground.demos.sortable_list.item_label_hint)}
            checked={withItemLabel}
            onCheckedChange={setWithItemLabel}
          />
          <DemoClassName
            builtIn={builtInClassName}
            value={extraClassName}
            onChange={setExtraClassName}
          />
        </>
      }
    >
      <div className="flex w-full flex-col gap-3">
        <SortableList
          items={items}
          onChange={setItems}
          className={className}
          itemLabel={withItemLabel ? (item) => item.label : undefined}
          renderItem={(band, index) => (
            <div className={rowClassName}>
              <span className={positionClassName}>{index + 1}</span>
              {band.label}
            </div>
          )}
        />
        <p className="text-xs text-muted-foreground">
          {t(($) => $.playground.demos.sortable_list.keyboard)}
        </p>
      </div>
    </DemoCard>
  );
}

export { SortableListDemo };
