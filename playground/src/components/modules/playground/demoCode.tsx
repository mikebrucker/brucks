"use client";

import { CopyCheckIcon, CopyIcon } from "@hugeicons/core-free-icons";
import { AppIcon, Button } from "brucks/ui";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { highlightJsx } from "@/components/modules/playground/highlightJsx";

/** The demo's code under its preview and props. */
function DemoCode({ code }: { code: string }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copy = () => {
    navigator.clipboard.writeText(code).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  };

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <div className="relative flex min-h-7 items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {t(($) => $.playground.code)}
        </p>
        {/* The clipboard API only exists in a secure context, which a LAN address over http is not. */}
        {"clipboard" in navigator ? (
          <>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={copy}
              aria-label={t(($) => $.playground.card.copy)}
              title={copied ? t(($) => $.playground.card.copied) : t(($) => $.playground.card.copy)}
              className={copied ? "border-theme-600" : undefined}
            >
              <AppIcon icon={copied ? CopyCheckIcon : CopyIcon} useThemeColor={copied} />
            </Button>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? t(($) => $.playground.card.copied) : ""}
            </span>
          </>
        ) : null}
      </div>
      <pre className="overflow-x-auto rounded-secondary bg-(--code-background) p-3 font-mono text-xs leading-relaxed text-(--code-foreground)">
        <code>
          {highlightJsx(code).map((token) =>
            token.kind ? (
              <span key={token.offset} style={{ color: `var(--code-${token.kind})` }}>
                {token.text}
              </span>
            ) : (
              token.text
            ),
          )}
        </code>
      </pre>
    </div>
  );
}

export { DemoCode };
