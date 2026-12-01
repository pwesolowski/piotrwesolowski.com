import { techLogos, type TechLogo } from "./tech-logos-data";

const AI = new Set(["Claude", "OpenAI", "Gemini", "MCP", "Hugging Face", "Ollama", "LangChain"]);

/** Dwa paski z logotypami technologii (AI i kod) jadące w przeciwne strony — jak na pioter.ai. */
export function TechMarquee({ label }: { label: string }) {
  const ai = techLogos.filter((l) => AI.has(l.name));
  const dev = techLogos.filter((l) => !AI.has(l.name));

  return (
    <div className="space-y-4">
      <h3 className="text-center text-[14px] leading-[1.4] font-medium text-muted-foreground">{label}</h3>
      <ul className="sr-only">
        {techLogos.map((l) => (
          <li key={l.name}>{l.name}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="space-y-3">
        <Row logos={ai} repeat={2} />
        <Row logos={dev} reverse />
      </div>
    </div>
  );
}

/** repeat > 1 wydłuża krótki pasek, żeby na szerokim ekranie nie było przerwy */
function Row({ logos, reverse, repeat = 1 }: { logos: TechLogo[]; reverse?: boolean; repeat?: number }) {
  const items = Array.from({ length: repeat }, () => logos).flat();

  return (
    <div className="marquee-row py-1.5">
      <div className="marquee-track" data-reverse={reverse || undefined}>
        {[0, 1].map((copy) => (
          <div key={copy} className="marquee-group" data-copy={copy || undefined}>
            {items.map((l, i) => (
              <span
                key={`${l.name}-${i}`}
                data-extra={i >= logos.length || undefined}
                className="tech-chip inline-flex shrink-0 items-center gap-2 rounded-full bg-muted px-4 py-2 text-[14px] font-medium"
                style={{ "--brand": l.color ?? "var(--foreground)" } as React.CSSProperties}
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="var(--brand)" fillRule="evenodd">
                  <path d={l.d} />
                </svg>
                {l.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
