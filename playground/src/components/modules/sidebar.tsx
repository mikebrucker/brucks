"use client";

import { cn, Sides } from "brucks/style";
import { useTranslation } from "react-i18next";
import { MenuContent } from "@/components/modules/menu";
import { useStyleStore } from "@/stores/useStyleStore";

interface SidebarProps {
  page: string;
  useTheme?: boolean;
}

function Sidebar({ page, useTheme = false }: SidebarProps) {
  const { t } = useTranslation();
  const menuSide = useStyleStore((state) => state.menuSide);

  return (
    <aside
      aria-label={t(($) => $.ariaLabels.menu)}
      className={cn(
        "flex flex-col shrink-0 w-80 pt-[calc(1rem+var(--inset-top))] pb-(--inset-bottom)",
        menuSide === Sides.right
          ? "border-l-2 shadow-[-5px_0_6px_-1px_rgb(0_0_0/0.25),-3px_0_4px_-2px_rgb(0_0_0/0.15)] dark:shadow-[-5px_0_6px_-1px_rgb(0_0_0/0.35),-3px_0_4px_-2px_rgb(0_0_0/0.22)]"
          : "border-r-2 shadow-[5px_0_6px_-1px_rgb(0_0_0/0.25),3px_0_4px_-2px_rgb(0_0_0/0.15)] dark:shadow-[5px_0_6px_-1px_rgb(0_0_0/0.35),3px_0_4px_-2px_rgb(0_0_0/0.22)]",
        useTheme
          ? cn(
              "from-theme-200 to-background",
              menuSide === Sides.right ? "bg-linear-to-br" : "bg-linear-to-bl",
            )
          : "bg-card",
      )}
    >
      <MenuContent page={page} stickySettings={false} />
    </aside>
  );
}

export { Sidebar };
