import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";

// tsc keeps the ~/ alias in emitted declarations, which apps installing brucks can't resolve.
for (const file of readdirSync("dist", { recursive: true })) {
  if (!file.endsWith(".d.ts")) continue;
  const path = join("dist", file);
  const source = readFileSync(path, "utf8");
  const fixed = source.replace(/(["'])~\/([^"']*)\1/g, (_, quote, target) => {
    const resolved = join("dist", target);
    const candidates = target.endsWith(".css")
      ? [resolved]
      : [`${resolved}.d.ts`, `${resolved}/index.d.ts`];
    if (!candidates.some((candidate) => existsSync(candidate))) {
      throw new Error(`${path}: ~/${target} is not in dist`);
    }
    const specifier = relative(dirname(path), resolved);
    return quote + (specifier.startsWith(".") ? specifier : `./${specifier}`) + quote;
  });
  if (fixed !== source) writeFileSync(path, fixed);
}
