"use client";

import { DashboardSquare01Icon } from "@hugeicons/core-free-icons";
import { HomeCard, type HomeCardProps } from "brucks/blucks";
import { Chip } from "brucks/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { DemoTextArea } from "@/components/modules/playground/demoTextArea";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";
import { useLanguageStore } from "@/stores/useLanguageStore";
import type { PropOptions } from "@/types/playground";

const HomeCardSizes: PropOptions<NonNullable<HomeCardProps["size"]>> = {
  hero: "hero",
  default: "default",
  compact: "compact",
};

function HomeCardDemo() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const [size, setSize] = useState(HomeCardSizes.default);
  const [asChild, setAsChild] = useState(true);
  const [title, setTitle] = useDemoState(t(($) => $.playground.demos.home_card.title));
  const [description, setDescription] = useDemoState(t(($) => $.playground.demos.home_card.text));
  const [showTitleBadge, setShowTitleBadge] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  const [showMedia, setShowMedia] = useState(false);
  const [titleClassName, setTitleClassName] = useState("");
  const [iconClassName, setIconClassName] = useState("");
  const [className, setClassName] = useState("");
  const [clicks, setClicks] = useState(0);

  const badge = t(($) => $.playground.demos.home_card.badge);
  const media = t(($) => $.playground.demos.home_card.media);
  const mediaClassName = "text-sm font-mono text-theme-600";
  const props = {
    size,
    title,
    description,
    icon: DashboardSquare01Icon,
    titleClassName,
    iconClassName,
    className,
    titleBadge: showTitleBadge ? <Chip text={badge} /> : null,
    badge: showBadge ? <Chip text={badge} /> : null,
    media: showMedia ? <p className={mediaClassName}>{media}</p> : null,
  };

  const code = printJsx(
    jsx(
      "HomeCard",
      omitDefaults(
        {
          asChild,
          size,
          title,
          description: description || undefined,
          icon: expr("DashboardSquare01Icon"),
          titleBadge: showTitleBadge ? jsx("Chip", { text: badge }) : undefined,
          badge: showBadge ? jsx("Chip", { text: badge }) : undefined,
          media: showMedia ? jsx("p", { className: mediaClassName }, media) : undefined,
          onClick: asChild ? undefined : expr("openDashboard"),
          titleClassName,
          iconClassName,
          className,
        },
        { asChild: false, size: HomeCardSizes.default },
      ),
      asChild ? jsx("Link", { to: `/${language}/home-card` }) : null,
    ),
  );

  return (
    <DemoCard
      name="HomeCard"
      description={t(($) => $.playground.demos.home_card.description)}
      code={code}
      controls={
        <>
          <DemoSelect label="size" options={HomeCardSizes} value={size} onChange={setSize} />
          <DemoSwitch
            label="asChild"
            hint={t(($) => $.playground.demos.home_card.as_child_hint)}
            checked={asChild}
            onCheckedChange={setAsChild}
          />
          <DemoText label="title" value={title} onChange={setTitle} stacked />
          <DemoTextArea label="description" value={description} onChange={setDescription} stacked />
          <DemoSwitch
            label="titleBadge"
            checked={showTitleBadge}
            onCheckedChange={setShowTitleBadge}
          />
          <DemoSwitch label="badge" checked={showBadge} onCheckedChange={setShowBadge} />
          <DemoSwitch label="media" checked={showMedia} onCheckedChange={setShowMedia} />
          <DemoClassNames
            items={[
              { label: "titleClassName", value: titleClassName, onChange: setTitleClassName },
              { label: "iconClassName", value: iconClassName, onChange: setIconClassName },
              { label: "className", value: className, onChange: setClassName },
            ]}
          />
        </>
      }
    >
      <div className="flex w-full max-w-sm flex-col gap-3">
        {asChild ? (
          <HomeCard asChild {...props}>
            {/* HomeCard puts its content inside the link. */}
            <Link to={`/${language}/home-card`} />
          </HomeCard>
        ) : (
          <>
            <HomeCard {...props} onClick={() => setClicks((count) => count + 1)} />
            <output className="font-mono text-sm text-muted-foreground">{`onClick ×${clicks}`}</output>
          </>
        )}
      </div>
    </DemoCard>
  );
}

export { HomeCardDemo };
