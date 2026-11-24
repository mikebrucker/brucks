"use client";

import { Progress } from "brucks/ui";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoNumber } from "@/components/modules/playground/demoNumber";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";

function ProgressDemo() {
  const { t } = useTranslation();
  const [running, setRunning] = useState(false);
  // value and max are unbounded on purpose, so both of Progress's clamps can be reached.
  const [value, setValue] = useState(40);
  const [max, setMax] = useState(100);
  const [step, setStep] = useState(1);
  const [speed, setSpeed] = useState(250);
  const [indicatorClassName, setIndicatorClassName] = useState("");
  const [className, setClassName] = useState("");

  // The max Progress draws against: 0 or below falls back to 1.
  const scale = max > 0 ? max : 1;
  // The step control never drops under its own min of 1; the animation still steps by at most the scale.
  const stepMax = Math.max(1, max);
  const shownStep = Math.min(step, stepMax);
  const tick = Math.min(step, scale);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setValue((current) => (current >= scale ? 0 : Math.min(Math.max(current, 0) + tick, scale)));
    }, speed);
    return () => clearInterval(interval);
  }, [running, scale, tick, speed]);

  const ariaLabel = t(($) => $.playground.demos.progress.aria_label);
  const code = printJsx(
    jsx(
      "Progress",
      omitDefaults(
        { value, max, "aria-label": ariaLabel, indicatorClassName, className },
        { max: 100 },
      ),
    ),
  );

  return (
    <DemoCard
      name="Progress"
      description={t(($) => $.playground.demos.progress.description)}
      code={code}
      controls={
        <>
          <DemoSwitch
            label="running"
            hint={t(($) => $.playground.demo_only)}
            checked={running}
            onCheckedChange={setRunning}
          />
          <DemoNumber label="value" value={value} onChange={setValue} />
          <DemoNumber label="max" value={max} onChange={setMax} />
          <DemoNumber
            label="step"
            hint={t(($) => $.playground.demo_only)}
            value={shownStep}
            onChange={setStep}
            step={1}
            min={1}
            max={stepMax}
            disabled={!running}
          />
          <DemoNumber
            label="speed"
            hint={`${t(($) => $.playground.milliseconds)}, ${t(($) => $.playground.demo_only)}`}
            value={speed}
            onChange={setSpeed}
            min={1}
            max={1000}
            disabled={!running}
          />
          <DemoClassNames
            items={[
              {
                label: "indicatorClassName",
                value: indicatorClassName,
                onChange: setIndicatorClassName,
              },
              { label: "className", value: className, onChange: setClassName },
            ]}
          />
        </>
      }
    >
      <div className="flex w-full flex-col gap-3">
        <Progress
          value={value}
          max={max}
          aria-label={ariaLabel}
          indicatorClassName={indicatorClassName}
          className={className}
        />
        <p className="text-center text-sm font-mono text-muted-foreground">
          {`${Math.round(value * 100) / 100} / ${max}`}
        </p>
      </div>
    </DemoCard>
  );
}

export { ProgressDemo };
