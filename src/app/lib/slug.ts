// Turns a project title into a stable, URL-safe slug used for /portofoliu/:slug.
// Kept in one place so Gallery (building links) and any consumer reading the
// :slug param stay in sync without duplicating the logic.
export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // strip diacritics (ă, â, î, ș, ț, etc.)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
