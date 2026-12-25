/**
 * Holiday touch: during December 2026 the page gets
 * data-season="navidad" on <html>, and the decorations
 * (components/season/holiday.tsx) show through the `navidad:` variant in
 * globals.css. It goes away on its own on January 1, and does not come back
 * in later years unless the year here changes.
 *
 * The date is the device's, read by an inline script before paint like the
 * theme's (src/lib/theme.ts): static pages and offline copies can't know today.
 */

/** Runs inline in <head>. Months count from 0: 11 is December. */
export const SEASON_SCRIPT = `(function(){var d=new Date();if(d.getFullYear()===2026&&d.getMonth()===11)document.documentElement.dataset.season="navidad"})()`;
