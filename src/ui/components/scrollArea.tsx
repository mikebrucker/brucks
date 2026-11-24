"use client";

import { ScrollArea as ScrollAreaPrimitive } from "radix-ui";
import { type ComponentProps, useEffect, useRef } from "react";
import { cn } from "~/style/utils";

/** A wheel notch in lines, and a page, in the pixels the deltas are turned into. */
const LINE_PX = 16;
const PAGE_FALLBACK_PX = 320;

/**
 * A scroll box with the platform's scrollbar swapped for one of ours. The
 * native bar is the reason a sideways row of chips is hard to place: on the
 * desktop it takes a row's worth of height out of a row that only has one, and
 * on Android it drops a heavy overlay on top of what it scrolls. Ours is laid
 * over the box rather than inside it, so it costs the box no room at all.
 *
 * `type="hover"` is the overlay-scrollbar rule and the reason it is the default
 * here: the bar comes up under the pointer, where it can be taken and dragged,
 * and is out of the way the rest of the time. A box that wants it kept up
 * passes `type="auto"` itself.
 *
 * The viewport wraps whatever it is handed in a block of its own, and that
 * block is what the scroll extent is measured against - so a row that scrolls
 * sideways puts its own flex container inside rather than handing the buttons
 * straight in.
 *
 * A sideways box also takes the wheel, which it would otherwise have no answer
 * to: a plain mouse sends nothing but `deltaY`, and the browser only spends
 * that sideways on a box it considers unable to scroll down - which this one,
 * with a viewport that scrolls in both axes, is not.
 */
function ScrollArea({
  className,
  children,
  orientation = "vertical",
  ...props
}: ComponentProps<typeof ScrollAreaPrimitive.Root> & {
  orientation?: "vertical" | "horizontal";
}) {
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = viewport.current;
    if (!node || orientation !== "horizontal") return;

    // Deltas come in whatever unit the device reports: pixels from most, lines
    // from Firefox on Windows, pages from the odd mouse driver.
    const pixelsOf = (event: WheelEvent) => {
      if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return event.deltaY * LINE_PX;
      if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
        return event.deltaY * (node.clientWidth || PAGE_FALLBACK_PX);
      }
      return event.deltaY;
    };

    const onWheel = (event: WheelEvent) => {
      // A trackpad swipe and a tilted wheel already say sideways; only a wheel
      // with nothing but a vertical delta is asking for a translation.
      if (event.deltaX !== 0 || event.deltaY === 0) return;

      const before = node.scrollLeft;
      node.scrollLeft += pixelsOf(event);
      // Only a wheel that actually moved the row is spent here. At either end
      // it is the page's, so a row under the cursor is not a dead patch that
      // swallows the scroll.
      if (node.scrollLeft !== before) event.preventDefault();
    };

    // Not React's `onWheel`: that one is delegated to the root as a passive
    // listener, where `preventDefault` does nothing but warn.
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [orientation]);

  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      type="hover"
      className={cn("relative overflow-hidden", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        ref={viewport}
        data-slot="scroll-area-viewport"
        className="size-full rounded-[inherit] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar orientation={orientation} />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        // `type="hover"` is a pointer entering the box, and on a touchscreen a
        // press is exactly that: tapping a chip raises the bar and leaves it
        // there. A finger has nothing to aim at it with anyway, so on a coarse
        // pointer the row is swiped without one.
        "flex touch-none select-none p-px transition-opacity data-[state=hidden]:opacity-0 pointer-coarse:hidden",
        orientation === "vertical" ? "h-full w-2" : null,
        orientation === "horizontal" ? "h-2 flex-col" : null,
        className,
      )}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 rounded-full bg-muted-foreground/40 transition-colors hover:bg-muted-foreground/70"
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  );
}

export { ScrollArea, ScrollBar };
