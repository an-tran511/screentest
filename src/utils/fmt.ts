/**
 * fmt — format a number as USD currency string
 * e.g. 1234.5 → "$1,234.50"
 */
export function fmt(n: number): string {
  return "$" + n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * padIndex — zero-pad a row index
 * e.g. 0 → "01", 9 → "10"
 */
export function padIndex(i: number): string {
  return String(i + 1).padStart(2, "0");
}
