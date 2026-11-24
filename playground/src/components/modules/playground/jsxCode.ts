/**
 * A demo's code: `jsx()` and `expr()` describe what its preview renders, from the same values,
 * and `printJsx()` lays that out the way Prettier would at 80 columns.
 */

const printWidth = 80;
const indentStep = "  ";

/** A JS expression, printed as written: a handler, a variable, an imported icon. */
class JsxExpression {
  readonly source: string;

  constructor(source: string) {
    this.source = source;
  }
}

/** An element, or a fragment when `type` is "". */
class JsxElement {
  readonly type: string;
  readonly props: JsxProps;
  readonly children: Array<JsxChild>;

  constructor(type: string, props: JsxProps, children: Array<JsxChild>) {
    this.type = type;
    this.props = props;
    this.children = children;
  }
}

export type JsxValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | JsxExpression
  | JsxElement
  | Array<JsxValue>
  | { [key: string]: JsxValue };

type JsxProps = Record<string, JsxValue>;
type JsxChild = string | JsxExpression | JsxElement | null | undefined | false;
type ShownChild = string | JsxExpression | JsxElement;

export const expr = (source: string) => new JsxExpression(source);

export const jsx = (type: string, props: JsxProps = {}, ...children: Array<JsxChild>) =>
  new JsxElement(type, props, children);

/** The props minus the ones equal to the component's own default, which code leaves out. */
export function omitDefaults<TProps extends JsxProps>(
  props: TProps,
  defaults: NoInfer<Partial<TProps>>,
): JsxProps {
  const fallbacks: JsxProps = defaults;
  return Object.fromEntries(
    Object.entries(props).filter(([name, value]) => value !== fallbacks[name]),
  );
}

export function printJsx(...nodes: Array<JsxElement | null | undefined | false>): string {
  return nodes
    .filter((node) => node instanceof JsxElement)
    .flatMap((node) => printElement(node, ""))
    .join("\n");
}

/** A `const` the code reads but doesn't render, such as the data it maps over. */
export const printConst = (name: string, value: JsxValue) =>
  printLiteral(`const ${name} = `, value, ";", "").join("\n");

const isClassProp = (name: string) => /^classNames?$|ClassName$/.test(name);

const shownProps = (element: JsxElement) =>
  Object.entries(element.props).filter(
    ([name, value]) =>
      value !== undefined &&
      value !== null &&
      !(isClassProp(name) && typeof value === "string" && value.trim() === ""),
  );

const shownChildren = (element: JsxElement) =>
  element.children.filter(
    (child): child is ShownChild =>
      child !== null && child !== undefined && child !== false && child !== "",
  );

const isPlainObject = (value: JsxValue): value is { [key: string]: JsxValue } =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value) &&
  !(value instanceof JsxExpression) &&
  !(value instanceof JsxElement);

const shownEntries = (value: { [key: string]: JsxValue }) =>
  Object.entries(value).filter(([, entry]) => entry !== undefined);

const propertyKey = (key: string) => (/^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key));

const fits = (indent: string, text: string) =>
  !text.includes("\n") && indent.length + text.length <= printWidth;

const reindent = (text: string, indent: string) => text.replaceAll("\n", `\n${indent}`);

function flatValue(value: JsxValue): string {
  if (value instanceof JsxElement) return flatElement(value);
  if (value instanceof JsxExpression) return value.source;
  if (Array.isArray(value)) return `[${value.map(flatValue).join(", ")}]`;
  if (isPlainObject(value)) {
    const entries = shownEntries(value).map(
      ([key, entry]) => `${propertyKey(key)}: ${flatValue(entry)}`,
    );
    return entries.length === 0 ? "{}" : `{ ${entries.join(", ")} }`;
  }
  return typeof value === "string" ? JSON.stringify(value) : String(value);
}

function flatAttribute(name: string, value: JsxValue) {
  if (value === true) return name;
  // A JSX attribute string has no escapes, and it decodes entities.
  if (typeof value === "string" && !/["&\n\r]/.test(value)) return `${name}="${value}"`;
  return `${name}={${flatValue(value)}}`;
}

function flatChild(child: ShownChild) {
  if (child instanceof JsxElement) return flatElement(child);
  if (child instanceof JsxExpression) return `{${child.source}}`;
  // JSX text loses the whitespace at its ends, and reads braces, angle brackets and entities as code.
  return child === child.trim() && !/[{}<>&\n\r]/.test(child)
    ? child
    : `{${JSON.stringify(child)}}`;
}

function flatOpeningTag(element: JsxElement, selfClosing: boolean) {
  const attributes = shownProps(element).map(([name, value]) => ` ${flatAttribute(name, value)}`);
  return `<${element.type}${attributes.join("")}${selfClosing ? " />" : ">"}`;
}

function flatElement(element: JsxElement): string {
  const children = shownChildren(element);
  if (children.length === 0) return flatOpeningTag(element, true);
  return `${flatOpeningTag(element, false)}${children.map(flatChild).join("")}</${element.type}>`;
}

function printElement(element: JsxElement, indent: string): Array<string> {
  const children = shownChildren(element);
  const flat = flatElement(element);
  // Element children always go on lines of their own, as in hand-written JSX.
  if (!children.some((child) => child instanceof JsxElement) && fits(indent, flat)) {
    return [indent + flat];
  }
  if (children.length === 0) return printOpeningTag(element, indent, true);
  const inner = indent + indentStep;
  return [
    ...printOpeningTag(element, indent, false),
    ...children.flatMap((child) =>
      child instanceof JsxElement
        ? printElement(child, inner)
        : [inner + reindent(flatChild(child), inner)],
    ),
    `${indent}</${element.type}>`,
  ];
}

function printOpeningTag(element: JsxElement, indent: string, selfClosing: boolean) {
  const flat = flatOpeningTag(element, selfClosing);
  if (fits(indent, flat)) return [indent + flat];
  const inner = indent + indentStep;
  return [
    `${indent}<${element.type}`,
    ...shownProps(element).flatMap(([name, value]) => printAttribute(name, value, inner)),
    indent + (selfClosing ? "/>" : ">"),
  ];
}

function printAttribute(name: string, value: JsxValue, indent: string): Array<string> {
  const flat = flatAttribute(name, value);
  if (fits(indent, flat)) return [indent + flat];
  if (value instanceof JsxElement) {
    return [`${indent}${name}={`, ...printElement(value, indent + indentStep), `${indent}}`];
  }
  if (Array.isArray(value) || isPlainObject(value)) {
    return printLiteral(`${name}={`, value, "}", indent);
  }
  return [indent + reindent(flat, indent)];
}

/** An array or object after `head`, on one line if it fits, else one entry per line. */
function printLiteral(head: string, value: JsxValue, tail: string, indent: string): Array<string> {
  const flat = head + flatValue(value) + tail;
  if (fits(indent, flat)) return [indent + flat];
  const inner = indent + indentStep;
  if (Array.isArray(value)) {
    return [
      `${indent}${head}[`,
      ...value.flatMap((item) => printLiteral("", item, ",", inner)),
      `${indent}]${tail}`,
    ];
  }
  if (isPlainObject(value)) {
    return [
      `${indent}${head}{`,
      ...shownEntries(value).flatMap(([key, entry]) =>
        printLiteral(`${propertyKey(key)}: `, entry, ",", inner),
      ),
      `${indent}}${tail}`,
    ];
  }
  return [indent + reindent(flat, indent)];
}
