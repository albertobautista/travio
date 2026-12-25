/**
 * Holiday touch: from December 1 to January 6 the page gets
 * data-season="navidad" on <html>, and the decorations
 * (components/season/holiday.tsx) show through the `navidad:` variant in
 * globals.css. It comes and goes on its own every year.
 *
 * The date is the device's, read by an inline script before paint like the
 * theme's (src/lib/theme.ts): static pages and offline copies can't know today.
 */

/** Runs inline in <head>. Months count from 0: 11 is December. */
export const SEASON_SCRIPT = `(function(){var d=new Date(),m=d.getMonth();if(m===11||(m===0&&d.getDate()<=6))document.documentElement.dataset.season="navidad"})()`;
