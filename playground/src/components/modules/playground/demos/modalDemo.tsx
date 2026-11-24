"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { useDisclosure } from "brucks/blucks";
import { cn } from "brucks/style";
import { Button, Modal, Popover, Select, useBrucksLabels, useModalCloseIcon } from "brucks/ui";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

/** From level 3 on the close icon stays a double arrow, so the nested scenario stops there. */
const deepestLevel = 3;

const genres = [
  { value: "progressive", label: "Progressive Metal" },
  { value: "technical-death", label: "Technical Death Metal" },
  { value: "alternative", label: "Alternative Metal" },
];

const builtInClassName = "bg-background rounded-primary max-w-sm w-full";

/** What every level gets. Modal content has no background or width of its own, so the nested ones need the className too. */
interface ModalLook {
  showClose: boolean;
  className: string;
  overlayClassName: string;
}

function ModalDemo() {
  const { t } = useTranslation();
  const modal = useDisclosure();
  const [title, setTitle] = useDemoState(t(($) => $.playground.demos.modal.title));
  const [showClose, setShowClose] = useState(true);
  const [extraClassName, setExtraClassName] = useState("");
  const [overlayClassName, setOverlayClassName] = useState("");
  const className = cn(builtInClassName, extraClassName);

  const code = printJsx(
    jsx(
      "Modal",
      omitDefaults(
        {
          open: expr("open"),
          onClose: expr("() => setOpen(false)"),
          title: title || undefined,
          showClose,
          className,
          overlayClassName,
        },
        { showClose: false },
      ),
      expr("/* … */"),
    ),
  );

  return (
    <DemoCard
      name="Modal"
      description={t(($) => $.playground.demos.modal.description)}
      code={code}
      controls={
        <>
          <DemoText
            label="title"
            hint={t(($) => $.playground.demos.modal.title_hint)}
            value={title}
            onChange={setTitle}
          />
          <DemoSwitch label="showClose" checked={showClose} onCheckedChange={setShowClose} />
          <DemoClassNames
            items={[
              {
                label: "className",
                builtIn: builtInClassName,
                value: extraClassName,
                onChange: setExtraClassName,
              },
              { label: "overlayClassName", value: overlayClassName, onChange: setOverlayClassName },
            ]}
          />
        </>
      }
    >
      <Button type="button" variant="outline" onClick={modal.open}>
        {t(($) => $.playground.demos.modal.trigger)}
      </Button>
      <ModalLevel
        level={1}
        open={modal.isOpen}
        onClose={modal.close}
        title={title || undefined}
        look={{ showClose, className, overlayClassName }}
      />
    </DemoCard>
  );
}

interface ModalLevelProps {
  level: number;
  open: boolean;
  onClose: () => void;
  /** Left out, the modal is named by the `dialog` label. */
  title?: string;
  look: ModalLook;
}

function ModalLevel({ level, open, onClose, title, look }: ModalLevelProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      showClose={look.showClose}
      className={look.className}
      overlayClassName={look.overlayClassName}
    >
      <ModalLevelContent level={level} onClose={onClose} title={title} look={look} />
    </Modal>
  );
}

/**
 * Rendered as the Modal's children: only there does useModalCloseIcon see the depth, and the next
 * level, nested in here, starts closed again each time this one opens.
 */
function ModalLevelContent({ level, onClose, title, look }: Omit<ModalLevelProps, "open">) {
  const { t } = useTranslation();
  const labels = useBrucksLabels();
  const nested = useDisclosure();
  const closeIcon = useModalCloseIcon();
  const nextLevel = level + 1;

  return (
    <div className="flex flex-col gap-3 p-4">
      {/* The same words the dialog is named by, fallback included. */}
      <p className="text-lg font-semibold">{title ?? labels.dialog}</p>
      <p className="text-sm text-muted-foreground">
        {level === 1
          ? t(($) => $.playground.demos.modal.body)
          : t(($) => $.playground.demos.modal.nested_body)}
      </p>
      {level === 1 ? <ModalLayers /> : null}
      {level < deepestLevel ? (
        <>
          <Button type="button" variant="outline" onClick={nested.open}>
            {t(($) => $.playground.demos.modal.nested_trigger)}
          </Button>
          <ModalLevel
            level={nextLevel}
            open={nested.isOpen}
            onClose={nested.close}
            title={t(($) => $.playground.demos.modal.nested_title, { level: nextLevel })}
            look={look}
          />
        </>
      ) : null}
      <Button type="button" variant="outline" onClick={onClose}>
        <HugeiconsIcon icon={closeIcon} data-icon="inline-start" aria-hidden="true" />
        {t(($) => $.playground.close)}
      </Button>
    </div>
  );
}

/** Popover and Select content sit on z-popover, above every modal's z-dialog. */
function ModalLayers() {
  const { t } = useTranslation();
  const selectId = useId();
  const [genre, setGenre] = useState("");

  return (
    <div className="flex flex-wrap items-end gap-2">
      <Popover
        className="w-64 p-3"
        useCloseButton
        trigger={
          <Button type="button" variant="outline">
            {t(($) => $.playground.demos.modal.popover_trigger)}
          </Button>
        }
      >
        <p className="px-2 pb-2 text-sm text-muted-foreground">
          {t(($) => $.playground.demos.modal.popover_body)}
        </p>
      </Popover>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={selectId} className="text-sm font-medium">
          {t(($) => $.playground.demos.modal.select_label)}
        </label>
        <Select
          id={selectId}
          options={genres}
          value={genre}
          onValueChange={setGenre}
          placeholder={t(($) => $.playground.demos.modal.select_placeholder)}
        />
      </div>
    </div>
  );
}

export { ModalDemo };
