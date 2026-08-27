"use client";

import { useCallback, useState } from "react";
import { RefreshCw } from "lucide-react";
import { CopyButton } from "./CopyButton";
import { Field, TextArea, Segmented } from "./ui";

type OS = "windows" | "mac" | "android" | "ios" | "linux";
type Browser = "chrome" | "firefox" | "safari" | "edge";

const OS_OPTIONS: { value: OS; label: string }[] = [
  { value: "windows", label: "Windows" },
  { value: "mac", label: "macOS" },
  { value: "android", label: "Android" },
  { value: "ios", label: "iOS" },
  { value: "linux", label: "Linux" },
];

const BROWSER_OPTIONS: { value: Browser; label: string }[] = [
  { value: "chrome", label: "Chrome" },
  { value: "firefox", label: "Firefox" },
  { value: "safari", label: "Safari" },
  { value: "edge", label: "Edge" },
];

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
const chromeVer = () => `${130 + Math.floor(Math.random() * 8)}.0.0.0`;
const firefoxVer = () => `${131 + Math.floor(Math.random() * 6)}.0`;
const safariVer = () => `${17 + Math.floor(Math.random() * 2)}.${Math.floor(Math.random() * 5)}`;

function osToken(os: OS): string {
  switch (os) {
    case "windows":
      return "Windows NT 10.0; Win64; x64";
    case "mac":
      return `Macintosh; Intel Mac OS X 10_15_${5 + Math.floor(Math.random() * 3)}`;
    case "android":
      return `Linux; Android ${13 + Math.floor(Math.random() * 3)}; ${pick(["Pixel 8", "SM-S918B", "Pixel 7a", "SM-A546B"])}`;
    case "ios":
      return `iPhone; CPU iPhone OS ${17 + Math.floor(Math.random() * 2)}_${Math.floor(Math.random() * 5)} like Mac OS X`;
    case "linux":
      return "X11; Linux x86_64";
  }
}

function build(os: OS, browser: Browser): string {
  const ot = osToken(os);
  const webkit = "AppleWebKit/537.36 (KHTML, like Gecko)";
  if (browser === "firefox") {
    if (os === "android")
      return `Mozilla/5.0 (${ot}) Gecko/${firefoxVer()} Firefox/${firefoxVer()}`;
    return `Mozilla/5.0 (${ot}; rv:${firefoxVer()}) Gecko/20100101 Firefox/${firefoxVer()}`;
  }
  if (browser === "safari") {
    if (os === "ios")
      return `Mozilla/5.0 (${ot}) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${safariVer()} Mobile/15E148 Safari/604.1`;
    return `Mozilla/5.0 (${ot}) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${safariVer()} Safari/605.1.15`;
  }
  const cv = chromeVer();
  const mobile = os === "android" ? " Mobile" : "";
  if (browser === "edge") {
    return `Mozilla/5.0 (${ot}) ${webkit} Chrome/${cv}${mobile} Safari/537.36 Edg/${cv}`;
  }
  // chrome
  if (os === "ios")
    return `Mozilla/5.0 (${ot}) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/${cv} Mobile/15E148 Safari/604.1`;
  return `Mozilla/5.0 (${ot}) ${webkit} Chrome/${cv}${mobile} Safari/537.36`;
}

const COUNTS = [
  { value: "1", label: "1" },
  { value: "5", label: "5" },
  { value: "10", label: "10" },
  { value: "25", label: "25" },
] as const;

export function UserAgentGenerator() {
  const [os, setOs] = useState<OS>("windows");
  const [browser, setBrowser] = useState<Browser>("chrome");
  const [count, setCount] = useState<string>("5");
  const [out, setOut] = useState<string>("");

  const generate = useCallback(() => {
    const n = Number(count);
    const list = Array.from({ length: n }, () => build(os, browser));
    setOut(list.join("\n"));
  }, [os, browser, count]);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Operating system">
          <Segmented options={OS_OPTIONS} value={os} onChange={setOs} />
        </Field>
        <Field label="Browser">
          <Segmented options={BROWSER_OPTIONS} value={browser} onChange={setBrowser} />
        </Field>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <Field label="How many">
          <Segmented options={COUNTS as unknown as { value: string; label: string }[]} value={count} onChange={setCount} />
        </Field>
        <button
          onClick={generate}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-b from-azure-500 to-azure-600 px-6 text-sm font-semibold text-white shadow-glow transition hover:shadow-glow-lg"
        >
          <RefreshCw className="h-4 w-4" /> Generate
        </button>
      </div>

      <Field label="User-agents" hint={out ? <CopyButton value={out} /> : undefined}>
        <TextArea
          value={out}
          rows={9}
          readOnly
          placeholder="Press Generate to create realistic user-agent strings…"
        />
      </Field>
    </div>
  );
}
