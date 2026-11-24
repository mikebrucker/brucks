"use client";

import { useDisclosure } from "brucks/blucks";
import { cn, keyboardButton } from "brucks/style";
import { Button, closeTopmost, Drawer, Modal, useCloseOnBack } from "brucks/ui";
import { type ReactNode, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";

/** Modal content has no background, corners or width of its own. */
const modalClassName = "bg-background rounded-primary max-w-sm w-full";

/** brucks's overlays join the stack on their own: only a custom one and the back button need code. */
const code = `const panel = useDisclosure();
useCloseOnBack(panel.isOpen, panel.close);

const closed = closeTopmost();`;

function BackStackDemo() {
  const { t } = useTranslation();
  // How many layers are open: the modal, the modal nested in it, the drawer nested in that.
  const [depth, setDepth] = useState(0);
  // The custom overlay: a plain div, put on the stack by hand.
  const panel = useDisclosure();
  useCloseOnBack(panel.isOpen, panel.close);
  const [returned, setReturned] = useState<boolean | null>(null);

  const layer = (number: number, name: string) =>
    t(($) => $.playground.demos.back_stack.layer, { number, name });
  const first = layer(1, "Modal");
  const second = layer(2, "Modal");
  const third = layer(3, "Drawer");

  return (
    <DemoCard
      name="useCloseOnBack"
      description={t(($) => $.playground.demos.back_stack.description)}
      code={code}
    >
      <div className="flex w-full flex-col items-center gap-4 text-center">
        <p className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
          <kbd className={cn(keyboardButton, "inline-flex items-center px-3")}>Backspace</kbd>
          {t(($) => $.playground.demos.back_stack.key)}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {/* All three open at once: each one mounts inside the one before, so they stack in that order. */}
          <Button type="button" variant="outline" onClick={() => setDepth(3)}>
            {t(($) => $.playground.demos.back_stack.open_stack)}
          </Button>
          <Button
            type="button"
            variant="outline"
            aria-expanded={panel.isOpen}
            onClick={panel.isOpen ? panel.close : panel.open}
          >
            {t(($) => $.playground.demos.back_stack.custom_overlay)}
          </Button>
          {/* Only clickable while nothing modal is open: the dialogs make the page inert. */}
          <Button
            type="button"
            variant="outline"
            className="font-mono"
            onClick={() => setReturned(closeTopmost())}
          >
            closeTopmost()
          </Button>
          <output className="font-mono text-sm">
            {returned === null ? null : `→ ${returned}`}
          </output>
        </div>
        {panel.isOpen ? (
          <div className="flex w-full max-w-sm flex-col gap-3 rounded-secondary border border-border bg-card p-3 text-left text-sm shadow-md">
            <p>{t(($) => $.playground.demos.back_stack.custom_overlay_body)}</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="self-end"
              onClick={panel.close}
            >
              {t(($) => $.playground.close)}
            </Button>
          </div>
        ) : null}
      </div>
      <Modal open={depth >= 1} onClose={() => setDepth(0)} title={first} className={modalClassName}>
        <StackLayer heading={first} onClose={() => setDepth(0)}>
          <Modal
            open={depth >= 2}
            onClose={() => setDepth(1)}
            title={second}
            className={modalClassName}
          >
            <StackLayer heading={second} onClose={() => setDepth(1)}>
              <Drawer open={depth >= 3} onClose={() => setDepth(2)} title={third}>
                <StackLayer heading={third} onClose={() => setDepth(2)} />
              </Drawer>
            </StackLayer>
          </Modal>
        </StackLayer>
      </Modal>
    </DemoCard>
  );
}

interface StackLayerProps {
  heading: string;
  onClose: () => void;
  /** The next layer up, rendered inside this one. */
  children?: ReactNode;
}

function StackLayer({ heading, onClose, children }: StackLayerProps) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-3 p-4">
      <p className="text-lg font-semibold">{heading}</p>
      <p className="text-sm text-muted-foreground">
        {t(($) => $.playground.demos.back_stack.layer_body)}
      </p>
      <Button type="button" variant="outline" onClick={onClose}>
        {t(($) => $.playground.close)}
      </Button>
      {children}
    </div>
  );
}

export { BackStackDemo };
