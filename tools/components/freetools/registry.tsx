"use client";

import { ProxyFormatConverter } from "./ProxyFormatConverter";
import { UserAgentGenerator } from "./UserAgentGenerator";
import { CurlConverter } from "./CurlConverter";
import { UuleGenerator } from "./UuleGenerator";
import { JsonCsvConverter } from "./JsonCsvConverter";
import { RobotsTester } from "./RobotsTester";

const components: Record<string, () => JSX.Element> = {
  "proxy-format-converter": ProxyFormatConverter,
  "user-agent-generator": UserAgentGenerator,
  "curl-converter": CurlConverter,
  "uule-generator": UuleGenerator,
  "json-csv-converter": JsonCsvConverter,
  "robots-tester": RobotsTester,
};

/** Render the interactive tool for a slug (client-side only). */
export function FreeToolRenderer({ slug }: { slug: string }) {
  const Comp = components[slug];
  if (!Comp) return null;
  return <Comp />;
}
