"use client";

import { Button } from "brucks/ui";
import { Component, type ComponentType, createContext, type ReactNode, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";

/** Remounts the demo with its default props. DemoCard puts it in its header. */
export const DemoResetContext = createContext<(() => void) | null>(null);

interface DemoSlotProps {
  name: string;
  Demo: ComponentType;
}

/** The demo inside an error boundary, so a crash stays inside its card. */
function DemoSlot({ name, Demo }: DemoSlotProps) {
  const [searchParams] = useSearchParams();
  const [resetKey, setResetKey] = useState(0);
  // `?crash` shows the fallback. It is state, not a one-shot throw, because
  // React retries a failed render once before it gives up on the tree.
  const [crash, setCrash] = useState(() => searchParams.has("crash"));
  const reset = () => {
    setCrash(false);
    setResetKey((key) => key + 1);
  };

  return (
    <DemoResetContext value={reset}>
      <DemoErrorBoundary key={resetKey} name={name} onReset={reset}>
        {crash ? <CrashProbe /> : null}
        <Demo />
      </DemoErrorBoundary>
    </DemoResetContext>
  );
}

function CrashProbe(): ReactNode {
  throw new Error("?crash");
}

interface DemoErrorBoundaryProps {
  name: string;
  onReset: () => void;
  children: ReactNode;
}

interface DemoErrorBoundaryState {
  error: Error | null;
}

class DemoErrorBoundary extends Component<DemoErrorBoundaryProps, DemoErrorBoundaryState> {
  state: DemoErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: unknown): DemoErrorBoundaryState {
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }

  render() {
    const { error } = this.state;
    return error ? (
      <DemoCrash name={this.props.name} error={error} onReset={this.props.onReset} />
    ) : (
      this.props.children
    );
  }
}

function DemoCrash({ name, error, onReset }: { name: string; error: Error; onReset: () => void }) {
  const { t } = useTranslation();
  return (
    <section
      aria-label={name}
      className="flex flex-col gap-3 rounded-primary bg-card border-2 border-destructive p-4"
    >
      <h1 className="text-lg font-semibold font-mono text-foreground">{name}</h1>
      <div role="alert" className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-destructive">
          {t(($) => $.playground.card.crashed)}
        </p>
        <p className="text-sm text-muted-foreground">{t(($) => $.playground.card.crashed_hint)}</p>
      </div>
      <pre className="overflow-x-auto rounded-secondary bg-muted p-3 text-xs font-mono">
        {error.message}
      </pre>
      <Button type="button" variant="outline" className="self-start" onClick={onReset}>
        {t(($) => $.playground.card.reset)}
      </Button>
    </section>
  );
}

export { DemoSlot };
