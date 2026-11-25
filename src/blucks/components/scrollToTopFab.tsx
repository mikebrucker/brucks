"use client";

import { FlyingHumanIcon } from "@hugeicons/core-free-icons";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import "~/blucks/components/scrollToTopFab.css";
import { useScrollAncestor } from "~/blucks/hooks/useScrollAncestor";
import { cn } from "~/style/utils";
import { Fab } from "~/ui/components/fab";
import { AppIcon } from "~/ui/components/icon";
import { useBrucksLabels } from "~/ui/lib/labels";

/** Frames the scroller may sit still before the climb counts as stalled. */
const STALLED_FRAMES = 3;

/** Reader input that means the scroller is theirs again. */
const HANDOVER_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

type ScrollToTopFabProps = {
  /** How many screen heights must be scrolled before the button appears. */
  screensBeforeVisible?: number;
  /** `inline` drops the fixed positioning and keeps the button in normal flow. */
  position?: "bottom-right" | "bottom-left" | "inline";
  className?: string;
  /** Draws the icon in the theme accent. */
  theme?: boolean;
  icon?: ComponentProps<typeof AppIcon>["icon"];
  /** Rocks the icon with the flap animation. */
  animate?: boolean;
};

function ScrollToTopFab({
  screensBeforeVisible = 2.5,
  position = "bottom-right",
  className,
  theme = false,
  icon = FlyingHumanIcon,
  animate = true,
}: ScrollToTopFabProps) {
  const labels = useBrucksLabels();

  // An in-flow button would leave a hole while hidden, so it never fades out.
  const fadesOnScroll = position !== "inline";

  const fabRef = useRef<HTMLButtonElement>(null);
  const scrollAncestor = useScrollAncestor(fabRef);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!scrollAncestor || !fadesOnScroll) return;

    const onScroll = () => {
      setVisible(scrollAncestor.scrollTop > scrollAncestor.clientHeight * screensBeforeVisible);
    };

    // The page's own scrolling fires its scroll events at the document, not at <html>.
    const scrollTarget: EventTarget =
      scrollAncestor === document.documentElement ? document : scrollAncestor;

    onScroll();
    scrollTarget.addEventListener("scroll", onScroll, { passive: true });

    return () => scrollTarget.removeEventListener("scroll", onScroll);
  }, [scrollAncestor, screensBeforeVisible, fadesOnScroll]);

  /** Tears down an in-flight climb: the frame loop and its handover listeners. */
  const endClimb = useRef<(() => void) | null>(null);
  useEffect(() => () => endClimb.current?.(), []);

  const scrollToTop = () => {
    if (!scrollAncestor) return;
    endClimb.current?.();

    // Focus goes up with the reader, instead of staying on a button left at the bottom (and hidden there).
    const fab = fabRef.current;
    if (fab && document.activeElement === fab) {
      scrollAncestor.focus({ preventScroll: true });
      if (document.activeElement === fab) fab.blur();
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scrollAncestor.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    /*
     * The browser paces a smooth scroll by its distance, and a virtualized list
     * puts hundreds of thousands of pixels between the bottom and the top, so
     * animating the whole trip crawls. Cut to within a screen of the top - none
     * of what is skipped is on screen long enough to read - and animate only
     * that last leg.
     */
    const runway = scrollAncestor.clientHeight;
    if (scrollAncestor.scrollTop > runway) {
      scrollAncestor.scrollTo({ top: runway, behavior: "auto" });
    }

    scrollAncestor.scrollTo({ top: 0, behavior: "smooth" });

    /*
     * A virtualized list remeasures rows as they scroll into view and re-anchors
     * the scroll offset to keep them from jumping, which cancels the native
     * animation partway up. Re-aim whenever the climb stalls short of the top,
     * and hand the scroller back the moment the reader touches it.
     */
    let frame = requestAnimationFrame(tick);
    let previousTop = scrollAncestor.scrollTop;
    let stalledFrames = 0;

    function tick() {
      if (!scrollAncestor) return;
      const { scrollTop } = scrollAncestor;

      if (scrollTop === 0) {
        endClimb.current?.();
        return;
      }

      stalledFrames = scrollTop === previousTop ? stalledFrames + 1 : 0;
      previousTop = scrollTop;

      if (stalledFrames >= STALLED_FRAMES) {
        stalledFrames = 0;
        scrollAncestor.scrollTo({ top: 0, behavior: "smooth" });
      }

      frame = requestAnimationFrame(tick);
    }

    const stop = () => endClimb.current?.();
    for (const event of HANDOVER_EVENTS) {
      scrollAncestor.addEventListener(event, stop, { passive: true });
    }

    endClimb.current = () => {
      cancelAnimationFrame(frame);
      for (const event of HANDOVER_EVENTS) {
        scrollAncestor.removeEventListener(event, stop);
      }
      endClimb.current = null;
    };
  };

  return (
    <Fab
      ref={fabRef}
      type="button"
      position={position}
      visible={fadesOnScroll ? visible : true}
      className={cn(className, theme ? "text-theme-600" : null)}
      aria-label={labels.scrollToTop}
      onClick={scrollToTop}
    >
      <AppIcon
        icon={icon}
        className={cn(
          animate && "animate-[flap_1s_ease-in-out_infinite]",
          icon === FlyingHumanIcon && "-rotate-25",
        )}
      />
    </Fab>
  );
}

export { ScrollToTopFab };
