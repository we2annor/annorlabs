/** Zero-based index to an eyebrow label: 0 → "01 —" */
export function sectionNumber(index: number) {
  return `${String(index + 1).padStart(2, "0")} —`;
}
