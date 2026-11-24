"use client";

import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "brucks/ui";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { DemoSlot } from "@/components/modules/playground/demoSlot";
import { type Demo, demos } from "@/components/modules/playground/registry";
import { useLanguageStore } from "@/stores/useLanguageStore";

/** One demo on its own page, with links to the demos before and after it in the menu. */
function DemoPage({ demo }: { demo: Demo }) {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const index = demos.indexOf(demo);
  const previous: Demo | undefined = demos[index - 1];
  const next: Demo | undefined = demos[index + 1];

  return (
    <>
      <DemoSlot key={demo.id} name={demo.name} Demo={demo.Demo} />
      <nav
        aria-label={t(($) => $.playground.pager.title)}
        className="flex flex-wrap justify-between gap-2"
      >
        {previous ? (
          <Button asChild variant="keyboard" className="h-13">
            <Link
              to={`/${language}/${previous.id}`}
              rel="prev"
              aria-label={t(($) => $.playground.pager.previous, { name: previous.name })}
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} data-icon="inline-start" className="size-5" />
              {previous.name}
            </Link>
          </Button>
        ) : null}
        {next ? (
          <Button asChild variant="keyboard" className="h-13 ml-auto">
            <Link
              to={`/${language}/${next.id}`}
              rel="next"
              aria-label={t(($) => $.playground.pager.next, { name: next.name })}
            >
              {next.name}
              <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" className="size-5" />
            </Link>
          </Button>
        ) : null}
      </nav>
    </>
  );
}

export { DemoPage };
