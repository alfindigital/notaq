export function formatIDR(n: number, hide = false): string {
  if (hide) return "•••";
  const v = Math.round(Number.isFinite(n) ? n : 0);
  const sign = v < 0 ? "-" : "";
  return "Rp" + sign + Math.abs(v).toLocaleString("id-ID");
}

/** Ringkas ala UMKM: 1.250.000 → "1,25jt", 45.000 → "45rb". */
export function formatIDRShort(n: number): string {
  const v = Math.round(Number.isFinite(n) ? n : 0);
  const sign = v < 0 ? "-" : "";
  const a = Math.abs(v);
  if (a >= 1_000_000_000) return `Rp${sign}${trim(a / 1_000_000_000)}M`;
  if (a >= 1_000_000) return `Rp${sign}${trim(a / 1_000_000)}jt`;
  if (a >= 10_000) return `Rp${sign}${Math.round(a / 1000)}rb`;
  return "Rp" + sign + a.toLocaleString("id-ID");
}
function trim(n: number): string {
  return n.toFixed(n < 10 ? 2 : 1).replace(/\.?0+$/, "").replace(".", ",");
}

/** Parse free-typed Rp input ("25.000", "Rp 25000", "25,000") into integer. */
export function parseIDRInput(s: string): number {
  if (!s) return 0;
  const digits = s.replace(/[^\d]/g, "");
  if (!digits) return 0;
  const n = parseInt(digits, 10);
  return Number.isFinite(n) ? n : 0;
}

export function formatIDRInput(n: number): string {
  if (!n) return "";
  return Math.round(n).toLocaleString("id-ID");
}

const DOW_ID = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const MON_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

/** "Sen, 27 Mei 2026" */
export function formatDateID(iso: string): string {
  const d = new Date(iso);
  return `${DOW_ID[d.getDay()]}, ${d.getDate()} ${MON_ID[d.getMonth()]} ${d.getFullYear()}`;
}

/** Backwards-compatible short date used in lists. */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getDate()} ${MON_ID[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${formatDate(iso)} · ${hh}:${mm}`;
}

export function toDateInput(iso: string): string {
  const d = new Date(iso);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
