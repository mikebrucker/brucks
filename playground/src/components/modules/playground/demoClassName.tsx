"use client";

import { Accordion } from "brucks/ui";
import { useId } from "react";
import { useTranslation } from "react-i18next";
import { DemoControl } from "@/components/modules/playground/demoControl";
import { DemoText } from "@/components/modules/playground/demoText";

interface DemoClassNameProps {
  /** The prop's real name: `className`, `classNames`, `indicatorClassName`, ... */
  label?: string;
  /**
   * The classes the demo itself gives the prop, shown read-only above the field. `value` adds to
   * them, so the prop gets `cn(builtIn, value)`.
   */
  builtIn?: string;
  value: string;
  onChange: (value: string) => void;
}

/** A free-text class prop. Tailwind only generates classes it found in brucks or the playground. */
function DemoClassName({ label = "className", builtIn, value, onChange }: DemoClassNameProps) {
  const { t } = useTranslation();
  const builtInId = useId();
  return (
    <>
      {builtIn ? (
        <DemoControl
          id={builtInId}
          label={t(($) => $.playground.class_name.built_in, { name: label })}
          stacked
        >
          <code className="font-mono text-xs wrap-break-word text-muted-foreground">{builtIn}</code>
        </DemoControl>
      ) : null}
      <DemoText
        label={label}
        placeholder={t(($) => $.playground.class_name.placeholder)}
        value={value}
        onChange={onChange}
        describedBy={builtIn ? builtInId : undefined}
        stacked
      />
    </>
  );
}

type ClassNameItem = DemoClassNameProps & { label: string };

const isBase = ({ label }: ClassNameItem) => label === "className" || label === "classNames";

/** All of a component's class props. From three on, all but the root one start folded away. */
function DemoClassNames({ items }: { items: Array<ClassNameItem> }) {
  const { t } = useTranslation();
  const base = items.filter(isBase);
  const rest = items.filter((item) => !isBase(item));
  const fields = (list: Array<ClassNameItem>) =>
    list.map((item) => <DemoClassName key={item.label} {...item} />);

  if (items.length <= 2) return fields([...base, ...rest]);
  return (
    <>
      {fields(base)}
      <Accordion
        title={t(($) => $.playground.class_name.more, { number: rest.length })}
        size="sm"
        defaultOpen={false}
        triggerClassName="px-0"
      >
        {fields(rest)}
      </Accordion>
    </>
  );
}

export { DemoClassName, DemoClassNames };
