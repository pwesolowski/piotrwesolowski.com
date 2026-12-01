import { companies, type Company } from "@/config/companies";

/**
 * Przesuwający się pasek firm, w których pracowałem (jak pasek technologii na pioter.ai).
 * Dwie identyczne kopie przesuwają się o -50%, więc pętla jest bez szwu.
 * Czytniki ekranu dostają zwykłą listę; przy prefers-reduced-motion pasek stoi i się zawija.
 */
export function CompanyMarquee({ label }: { label: string }) {
  return (
    <div className="space-y-4">
      <h3 className="text-center text-[14px] leading-[1.4] font-medium text-muted-foreground">{label}</h3>
      <ul className="sr-only">
        {companies.map((c) => (
          <li key={c.name}>{c.name}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="marquee-row py-2">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="marquee-group" data-copy={copy || undefined}>
              {/* pasek ×2, żeby na szerokim ekranie nie było przerwy */}
              {[...companies, ...companies].map((c, i) => (
                <Chip key={`${c.name}-${i}`} company={c} extra={i >= companies.length} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Chip({ company, extra }: { company: Company; extra: boolean }) {
  return (
    <span
      data-extra={extra || undefined}
      className="company-chip inline-flex shrink-0 items-center gap-3 rounded-full bg-muted py-2 pr-5 pl-2 text-[17px] font-semibold tracking-[-0.01em]"
    >
      {company.logo ? (
        // eslint-disable-next-line @next/next/no-img-element -- małe SVG, bez optymalizacji
        <img src={company.logo} alt="" className="h-8 w-auto" />
      ) : (
        <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-foreground px-2 text-[11px] font-bold tracking-[0.02em] text-background">
          {company.monogram}
        </span>
      )}
      {company.name}
    </span>
  );
}
