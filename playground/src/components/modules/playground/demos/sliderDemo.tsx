"use client";

import { Slider } from "brucks/ui";
import { type ComponentProps, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoNumber } from "@/components/modules/playground/demoNumber";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

type SliderValue = ComponentProps<typeof Slider>["value"];

/** Playground-only: `Slider` derives its thumb count from the length of the value tuple. */
const SliderThumbCounts = {
  one: "one",
  two: "two",
} as const;
type SliderThumbCount = keyof typeof SliderThumbCounts;

/** Playground-only: `min`/`max`/`step` and `steps` exclude each other, so each is its own branch. */
const SliderScales = {
  range: "range",
  steps: "steps",
} as const;
type SliderScale = keyof typeof SliderScales;

/** Uneven on purpose: the track still spaces the stops evenly. */
const defaultSteps = [1, 2, 5, 10, 20, 50, 100];

/** Bounds min and max, so showSteps draws at most 2001 ticks even at the smallest step of 1. */
const limit = 1000;

/** The finite numbers in a comma list, ascending and without duplicates; the default if fewer than two. */
function parseSteps(text: string): Array<number> {
  const numbers = text
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => entry !== "")
    .map(Number)
    .filter((entry) => Number.isFinite(entry));
  const steps = Array.from(new Set(numbers)).sort((a, b) => a - b);
  return steps.length >= 2 ? steps : defaultSteps;
}

/** One name per thumb from a comma list. An empty entry falls back to `label`, like a missing one. */
function parseThumbLabels(text: string, label: string): Array<string> | undefined {
  const names = text.split(",").map((entry) => entry.trim());
  return names.some((name) => name !== "") ? names.map((name) => name || label) : undefined;
}

const mapValue = (value: SliderValue, map: (entry: number) => number): SliderValue =>
  value.length === 1 ? [map(value[0])] : [map(value[0]), map(value[1])];

/** The index of the entry closest to `value`, the stop Slider shows an off-scale value at. */
const nearestIndex = (steps: Array<number>, value: number) =>
  steps.reduce(
    (nearest, entry, index) =>
      Math.abs(entry - value) < Math.abs(steps[nearest] - value) ? index : nearest,
    0,
  );

/**
 * Moves a value to where Radix would let the thumbs rest: onto the step grid between min and
 * max, and with two thumbs at least one step apart.
 */
function fitRange(value: SliderValue, min: number, max: number, step: number): SliderValue {
  const snap = (entry: number) =>
    Math.min(max, Math.max(min, min + Math.round((entry - min) / step) * step));
  if (value.length === 1) return [snap(value[0])];
  const low = Math.min(snap(value[0]), snap(value[1]));
  const high = Math.max(snap(value[0]), snap(value[1]), Math.min(max, low + step));
  return [Math.min(low, high - step), high];
}

/** The same for a steps list, whose track runs over the indices. */
const fitSteps = (value: SliderValue, steps: Array<number>) =>
  mapValue(
    fitRange(
      mapValue(value, (entry) => nearestIndex(steps, entry)),
      0,
      steps.length - 1,
      1,
    ),
    (index) => steps[index],
  );

function SliderDemo() {
  const { t } = useTranslation();
  const [scale, setScale] = useState<SliderScale>(SliderScales.range);
  const [thumbs, setThumbs] = useState<SliderThumbCount>(SliderThumbCounts.one);
  const [stepsText, setStepsText] = useState(defaultSteps.join(", "));
  const [label, setLabel] = useDemoState(t(($) => $.playground.demos.slider.label));
  const [thumbLabels, setThumbLabels] = useDemoState(
    t(($) => $.playground.demos.slider.thumb_labels),
  );
  const [showSteps, setShowSteps] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(100);
  // 10 rather than 1, so showSteps draws 11 ticks instead of 101.
  const [step, setStep] = useState(10);
  const [single, setSingle] = useState<[number]>([40]);
  const [range, setRange] = useState<[number, number]>([20, 70]);
  const [className, setClassName] = useState("");

  const usesSteps = scale === SliderScales.steps;
  const hasTwoThumbs = thumbs === SliderThumbCounts.two;
  const steps = parseSteps(stepsText);
  // The min and max controls keep min below max, so the span is at least the smallest step.
  const fittedStep = Math.min(step, max - min);
  // The stored value stays as it was; what the slider and the readout get fits the current scale.
  const stored: SliderValue = hasTwoThumbs ? range : single;
  const value = usesSteps ? fitSteps(stored, steps) : fitRange(stored, min, max, fittedStep);
  const labelProp = label.trim() === "" ? undefined : label;
  const thumbLabelsProp = hasTwoThumbs ? parseThumbLabels(thumbLabels, label) : undefined;

  const onValueChange = (next: SliderValue) => {
    if (next.length === 2) setRange(next);
    else setSingle(next);
  };

  const code = printJsx(
    jsx(
      "Slider",
      omitDefaults(
        {
          ...(usesSteps ? { steps } : { min, max, step: fittedStep }),
          showSteps,
          value,
          onValueChange: expr("setValue"),
          disabled,
          label: labelProp,
          thumbLabels: thumbLabelsProp,
          className,
        },
        { min: 0, max: 100, step: 1, showSteps: false, disabled: false },
      ),
    ),
  );

  return (
    <DemoCard
      name="Slider"
      description={t(($) => $.playground.demos.slider.description)}
      code={code}
      controls={
        <>
          <DemoSelect
            label="scale"
            hint={t(($) => $.playground.demo_only)}
            options={SliderScales}
            value={scale}
            onChange={setScale}
          />
          <DemoSelect
            label="thumbs"
            hint={t(($) => $.playground.demo_only)}
            options={SliderThumbCounts}
            value={thumbs}
            onChange={setThumbs}
          />
          <DemoText
            label="steps"
            hint={t(($) => $.playground.demos.slider.steps_hint)}
            value={stepsText}
            onChange={setStepsText}
            disabled={!usesSteps}
            stacked
          />
          <DemoText
            label="label"
            hint={t(($) => $.playground.demos.slider.label_hint)}
            value={label}
            onChange={setLabel}
          />
          <DemoText
            label="thumbLabels"
            hint={t(($) => $.playground.demos.slider.thumb_labels_hint)}
            value={thumbLabels}
            onChange={setThumbLabels}
            disabled={!hasTwoThumbs}
            stacked
          />
          <DemoSwitch label="showSteps" checked={showSteps} onCheckedChange={setShowSteps} />
          <DemoSwitch label="disabled" checked={disabled} onCheckedChange={setDisabled} />
          <DemoNumber
            label="min"
            value={min}
            onChange={setMin}
            min={-limit}
            max={max - 1}
            disabled={usesSteps}
          />
          <DemoNumber
            label="max"
            value={max}
            onChange={setMax}
            min={min + 1}
            max={limit}
            disabled={usesSteps}
          />
          <DemoNumber
            label="step"
            value={fittedStep}
            onChange={setStep}
            min={1}
            max={max - min}
            disabled={usesSteps}
          />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      <div className="flex w-full flex-col gap-3">
        {usesSteps ? (
          <Slider
            steps={steps}
            showSteps={showSteps}
            value={value}
            onValueChange={onValueChange}
            disabled={disabled}
            label={labelProp}
            thumbLabels={thumbLabelsProp}
            className={className}
          />
        ) : (
          <Slider
            min={min}
            max={max}
            step={fittedStep}
            showSteps={showSteps}
            value={value}
            onValueChange={onValueChange}
            disabled={disabled}
            label={labelProp}
            thumbLabels={thumbLabelsProp}
            className={className}
          />
        )}
        <p className="text-center text-sm font-mono text-muted-foreground">
          {`[${value.map((entry) => Math.round(entry * 100) / 100).join(", ")}]`}
        </p>
      </div>
    </DemoCard>
  );
}

export { SliderDemo };
