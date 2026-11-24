"use client";

import { Accessibility } from "@dnd-kit/dom";
import { move } from "@dnd-kit/helpers";
import { DragDropProvider, type DragEndEvent } from "@dnd-kit/react";
import { type ReactNode, useState } from "react";
import { cn } from "~/style/utils";
import { SortableListRow } from "~/ui/components/sortableListRow";
import { useBrucksLabels } from "~/ui/lib/labels";

type SortableItem = {
  id: string | number;
};

type SortableListProps<T extends SortableItem> = {
  items: Array<T>;
  onChange: (items: Array<T>) => void;
  renderItem: (item: T, index: number) => ReactNode;
  className?: string;
  itemLabel?: (item: T) => string;
};

export function SortableList<T extends SortableItem>({
  items,
  onChange,
  renderItem,
  className,
  itemLabel,
}: SortableListProps<T>) {
  const labels = useBrucksLabels();
  /** Screen Reader */
  const [announcement, setAnnouncement] = useState("");

  function handleDragEnd(event: DragEndEvent) {
    const next = move(items, event);
    onChange(next);

    const moved = next.find((item) => item.id === event.operation.source?.id);
    if (!moved) return;
    const position = next.indexOf(moved);
    if (items[position]?.id === moved.id) return;
    setAnnouncement(
      labels.reorderAnnouncement({
        item: itemLabel?.(moved) ?? String(moved.id),
        position: position + 1,
        total: next.length,
      }),
    );
  }

  return (
    <DragDropProvider
      onDragEnd={handleDragEnd}
      // dnd-kit's own instructions and announcements are English and name items by id. The
      // instructions come from the labels instead, and the move is announced below.
      plugins={(defaults) => [
        ...defaults.filter((plugin) => plugin !== Accessibility),
        Accessibility.configure({
          screenReaderInstructions: { draggable: labels.dragInstructions },
          announcements: { dragstart: () => undefined, dragend: () => undefined },
        }),
      ]}
    >
      <div className={cn("flex flex-col gap-2", className)}>
        {items.map((item, index) => (
          <SortableListRow key={item.id} id={item.id} index={index}>
            {renderItem(item, index)}
          </SortableListRow>
        ))}
      </div>
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </DragDropProvider>
  );
}
