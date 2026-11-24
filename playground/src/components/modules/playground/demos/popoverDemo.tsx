"use client";

import { cn } from "brucks/style";
import { Button, Popover, PopoverClose } from "brucks/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import {
  expr,
  jsx,
  omitDefaults,
  printConst,
  printJsx,
} from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

const genres = ["Progressive Metal", "Technical Death Metal", "Alternative Metal"];

const builtInClassName = "w-64 p-3";

const genreButtonsCode = expr(`genres.map((genre) => (
  <PopoverClose key={genre} asChild>
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => setPicked(genre)}
    >
      {genre}
    </Button>
  </PopoverClose>
))`);

function PopoverDemo() {
  const { t } = useTranslation();
  const [title, setTitle] = useDemoState(t(($) => $.playground.demos.popover.title));
  const [useCloseButton, setUseCloseButton] = useState(true);
  const [extraTitleClassName, setExtraTitleClassName] = useState("");
  const [extraClassName, setExtraClassName] = useState("");
  const [picked, setPicked] = useState("");
  const className = cn(builtInClassName, extraClassName);

  const trigger = t(($) => $.playground.demos.popover.trigger);
  const code = `${printConst("genres", genres)}\n\n${printJsx(
    jsx(
      "Popover",
      omitDefaults(
        {
          trigger: jsx("Button", { type: "button", variant: "outline" }, trigger),
          title: title || undefined,
          titleClassName: extraTitleClassName,
          useCloseButton,
          className,
        },
        { useCloseButton: false },
      ),
      genreButtonsCode,
    ),
  )}`;

  return (
    <DemoCard
      name="Popover"
      description={t(($) => $.playground.demos.popover.description)}
      code={code}
      controls={
        <>
          <DemoText label="title" value={title} onChange={setTitle} />
          <DemoSwitch
            label="useCloseButton"
            hint={t(($) => $.playground.demos.popover.use_close_button_hint)}
            checked={useCloseButton}
            onCheckedChange={setUseCloseButton}
          />
          <DemoClassNames
            items={[
              {
                label: "titleClassName",
                value: extraTitleClassName,
                onChange: setExtraTitleClassName,
              },
              {
                label: "className",
                builtIn: builtInClassName,
                value: extraClassName,
                onChange: setExtraClassName,
              },
            ]}
          />
        </>
      }
    >
      <div className="flex flex-col items-center gap-2">
        <Popover
          title={title || undefined}
          titleClassName={extraTitleClassName}
          useCloseButton={useCloseButton}
          className={className}
          trigger={
            <Button type="button" variant="outline">
              {trigger}
            </Button>
          }
        >
          <div className="flex flex-col gap-3 px-2 pb-2">
            <p className="text-sm text-muted-foreground">
              {t(($) => $.playground.demos.popover.body)}
            </p>
            <div className="flex flex-col gap-1.5">
              {genres.map((genre) => (
                <PopoverClose key={genre} asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setPicked(genre)}
                  >
                    {genre}
                  </Button>
                </PopoverClose>
              ))}
            </div>
          </div>
        </Popover>
        <output className="text-sm text-muted-foreground">
          {picked
            ? t(($) => $.playground.demos.popover.picked, { genre: picked })
            : t(($) => $.playground.demos.popover.nothing_picked)}
        </output>
      </div>
    </DemoCard>
  );
}

export { PopoverDemo };
