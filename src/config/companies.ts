/**
 * Firmy, w których pracowałem — pasek na stronie głównej.
 * `logo`: opcjonalna ścieżka do SVG w /public (np. "/logos/ubs.svg");
 * bez niej chip pokazuje monogram.
 */
export type Company = { name: string; monogram: string; logo?: string };

export const companies: Company[] = [
  { name: "Equal Experts", monogram: "EE" },
  { name: "Wayfair", monogram: "W" },
  { name: "John Lewis", monogram: "JL" },
  { name: "KMD", monogram: "KMD" },
  { name: "Vrenetic", monogram: "V" },
  { name: "HRS", monogram: "HRS" },
  { name: "UBS", monogram: "UBS" },
];
