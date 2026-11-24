/** Splits the code `printJsx()` prints into tokens, kinded the way VS Code's themes color them. */

export type TokenKind =
  | "tag-bracket"
  | "tag"
  | "component"
  | "attribute"
  | "string"
  | "number"
  | "keyword"
  | "control"
  | "function"
  | "variable"
  | "comment"
  | "bracket-1"
  | "bracket-2"
  | "bracket-3";

export type Token = { text: string; kind?: TokenKind; offset: number };

type Mode = "js" | "tag" | "children";

const patterns: Record<Mode, RegExp> = {
  js: /(?<comment>\/\*[\s\S]*?\*\/|\/\/.*)|(?<string>"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(?<word>[A-Za-z_$][\w$]*)|(?<number>\d+(?:\.\d+)?)|(?<arrow>=>)|(?<openTag><(?:[A-Za-z][\w.:-]*|>))|(?<open>[([{])|(?<close>[)\]}])|(?<other>\s+|[\s\S])/y,
  tag: /(?<tagEnd>\/?>)|(?<attribute>[A-Za-z_$][\w$:.-]*)|(?<string>"[^"]*"|'[^']*')|(?<open>\{)|(?<other>\s+|[\s\S])/y,
  children:
    /(?<closeTag><\/[\w.:-]*>)|(?<openTag><(?:[A-Za-z][\w.:-]*|>))|(?<open>\{)|(?<other>[^<{]+|[\s\S])/y,
};

const controlWords = new Set(
  "return if else for while do switch case default break continue throw try catch finally await import export from as yield".split(
    " ",
  ),
);
const keywordWords = new Set(
  "const let var function class new this typeof instanceof in of void delete true false null undefined async extends".split(
    " ",
  ),
);
/** VS Code's bracket pair colorization; JSX's tag brackets don't count. */
const bracketKinds: Array<TokenKind> = ["bracket-1", "bracket-2", "bracket-3"];

const tagKind = (name: string): TokenKind => (/^[A-Z]|\./.test(name) ? "component" : "tag");

export function highlightJsx(code: string): Array<Token> {
  const tokens: Array<Token> = [];
  const modes: Array<Mode> = ["js"];
  let at = 0;
  let depth = 0;

  const emit = (text: string, kind?: TokenKind) => {
    if (text) tokens.push({ text, kind, offset: at });
    at += text.length;
  };
  const top = () => modes[modes.length - 1];
  const leave = () => {
    if (modes.length > 1) modes.pop();
  };

  while (at < code.length) {
    const mode = top();
    const pattern = patterns[mode];
    pattern.lastIndex = at;
    const groups = pattern.exec(code)?.groups ?? {};
    const [group, text] = Object.entries(groups).find(([, value]) => value !== undefined) ?? [
      "other",
      code[at],
    ];

    if (group === "word") {
      if (controlWords.has(text)) emit(text, "control");
      else if (keywordWords.has(text)) emit(text, "keyword");
      else emit(text, code[at + text.length] === "(" ? "function" : "variable");
    } else if (group === "comment" || group === "string" || group === "number") {
      emit(text, group);
    } else if (group === "attribute") {
      emit(text, "attribute");
    } else if (group === "arrow") {
      emit(text, "keyword");
    } else if (group === "openTag") {
      if (text === "<>") {
        emit(text, "tag-bracket");
        modes.push("children");
      } else {
        emit("<", "tag-bracket");
        emit(text.slice(1), tagKind(text.slice(1)));
        modes.push("tag");
      }
    } else if (group === "closeTag") {
      emit("</", "tag-bracket");
      emit(text.slice(2, -1), tagKind(text.slice(2, -1)));
      emit(">", "tag-bracket");
      leave();
    } else if (group === "tagEnd") {
      emit(text, "tag-bracket");
      if (text === "/>") leave();
      else modes[modes.length - 1] = "children";
    } else if (group === "open") {
      emit(text, bracketKinds[depth % 3]);
      depth += 1;
      if (text === "{") modes.push("js");
    } else if (group === "close") {
      depth = Math.max(depth - 1, 0);
      if (text === "}") leave();
      emit(text, bracketKinds[depth % 3]);
    } else {
      emit(text);
    }
  }
  return tokens;
}
