"use client";

import { cn } from "brucks/style";
import { Button, Form, FormControl, FormField, FormLabel, FormMessage, Input } from "brucks/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

/**
 * A custom FormMessage rule: returning true shows the message. It lives at module level, so its
 * identity is stable and Radix registers the matcher once instead of on every render.
 */
const isExampleAddress = (value: string) => value.toLowerCase().endsWith("@example.com");

const builtInClassName = "flex w-full flex-col gap-3";

function FormDemo() {
  const { t } = useTranslation();
  const [label, setLabel] = useDemoState(t(($) => $.playground.demos.form.label));
  const [required, setRequired] = useState(true);
  const [serverInvalid, setServerInvalid] = useState(false);
  const [extraClassName, setExtraClassName] = useState("");
  const className = cn(builtInClassName, extraClassName);

  const placeholder = t(($) => $.playground.demos.form.placeholder);
  const fallbackLabel = label.trim() === "" ? t(($) => $.playground.demos.form.label) : undefined;
  const messages = {
    required: t(($) => $.playground.demos.form.required),
    typeMismatch: t(($) => $.playground.demos.form.type_mismatch),
    exampleDomain: t(($) => $.playground.demos.form.example_domain),
    taken: t(($) => $.playground.demos.form.taken),
  };
  const submit = t(($) => $.playground.demos.form.submit);

  const code = printJsx(
    jsx(
      "Form",
      {
        className,
        onSubmit: expr("(event) => event.preventDefault()"),
        onClearServerErrors: expr("() => setServerInvalid(false)"),
      },
      jsx(
        "FormField",
        { name: "email", serverInvalid: serverInvalid || undefined },
        jsx("FormLabel", {}, label),
        jsx(
          "FormControl",
          { asChild: true },
          jsx("Input", {
            variant: "outline",
            type: "email",
            required: required || undefined,
            placeholder,
            "aria-label": fallbackLabel,
          }),
        ),
        jsx("FormMessage", { match: "valueMissing" }, messages.required),
        jsx("FormMessage", { match: "typeMismatch" }, messages.typeMismatch),
        jsx(
          "FormMessage",
          { match: expr('(value) => value.toLowerCase().endsWith("@example.com")') },
          messages.exampleDomain,
        ),
        serverInvalid && jsx("FormMessage", {}, messages.taken),
      ),
      jsx("Button", { type: "submit", variant: "outline", className: "w-fit" }, submit),
    ),
  );

  return (
    <DemoCard
      name="Form"
      description={t(($) => $.playground.demos.form.description)}
      code={code}
      controls={
        <>
          <DemoText label="FormLabel" value={label} onChange={setLabel} />
          <DemoSwitch label="required" checked={required} onCheckedChange={setRequired} />
          <DemoSwitch
            label="serverInvalid"
            checked={serverInvalid}
            onCheckedChange={setServerInvalid}
          />
          <DemoClassName
            builtIn={builtInClassName}
            value={extraClassName}
            onChange={setExtraClassName}
          />
        </>
      }
    >
      <Form
        className={className}
        onSubmit={(event) => event.preventDefault()}
        onClearServerErrors={() => setServerInvalid(false)}
      >
        <FormField name="email" serverInvalid={serverInvalid}>
          <FormLabel>{label}</FormLabel>
          <FormControl asChild>
            {/* An emptied FormLabel names nothing, so the field falls back to an aria-label. */}
            <Input
              variant="outline"
              type="email"
              required={required}
              placeholder={placeholder}
              aria-label={fallbackLabel}
            />
          </FormControl>
          <FormMessage match="valueMissing">{messages.required}</FormMessage>
          <FormMessage match="typeMismatch">{messages.typeMismatch}</FormMessage>
          <FormMessage match={isExampleAddress}>{messages.exampleDomain}</FormMessage>
          {serverInvalid ? <FormMessage>{messages.taken}</FormMessage> : null}
        </FormField>
        <Button type="submit" variant="outline" className="w-fit">
          {submit}
        </Button>
      </Form>
    </DemoCard>
  );
}

export { FormDemo };
