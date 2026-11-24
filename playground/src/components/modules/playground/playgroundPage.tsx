"use client";

import { Button, Note } from "brucks/ui";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { demos } from "@/components/modules/playground/registry";
import { useLanguageStore } from "@/stores/useLanguageStore";

/** bruck's playground page: a link to every demo's own page, in menu order. */
function PlaygroundPage() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);

  return (
    <div className="w-full flex flex-col gap-4">
      <h1 className="font-metal-mania font-semibold tracking-widest text-foreground text-xl sm:text-2xl transition-[font-size] duration-500">
        {t(($) => $.playground.title)}
      </h1>
      <Note text={t(($) => $.playground.description)} />
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-2">
        {demos.map((demo) => (
          <li key={demo.id} className="flex">
            <Button asChild variant="keyboard" className="grow justify-start h-13">
              <Link to={`/${language}/${demo.id}`}>{demo.name}</Link>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { PlaygroundPage };
