import { cn } from "@/lib/utils";

/** Lightweight JSON syntax highlighter (keys, strings, numbers, booleans). */
function highlight(json: string) {
  const tokens: { text: string; cls: string }[] = [];
  const regex =
    /("(\\.|[^"\\])*"\s*:)|("(\\.|[^"\\])*")|(-?\d+(\.\d+)?([eE][+-]?\d+)?)|(\btrue\b|\bfalse\b|\bnull\b)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(json)) !== null) {
    if (m.index > last) tokens.push({ text: json.slice(last, m.index), cls: "text-slate-500" });
    const t = m[0];
    let cls = "text-slate-300";
    if (m[1]) cls = "text-azure-400"; // key
    else if (m[3]) cls = "text-emerald-300"; // string
    else if (m[5]) cls = "text-amber-300"; // number
    else if (m[8]) cls = "text-fuchsia-300"; // boolean/null
    tokens.push({ text: t, cls });
    last = regex.lastIndex;
  }
  if (last < json.length) tokens.push({ text: json.slice(last), cls: "text-slate-500" });
  return tokens;
}

export function JsonPreview({
  data,
  className,
}: {
  data: unknown;
  className?: string;
}) {
  const json = JSON.stringify(data, null, 2);
  const tokens = highlight(json);
  return (
    <pre
      className={cn(
        "overflow-x-auto rounded-xl border border-white/10 bg-navy-950/80 p-4 font-mono text-[13px] leading-relaxed",
        className,
      )}
    >
      <code>
        {tokens.map((t, i) => (
          <span key={i} className={t.cls}>
            {t.text}
          </span>
        ))}
      </code>
    </pre>
  );
}
