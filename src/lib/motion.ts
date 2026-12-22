/**
 * "Calm" mode disables scroll choreography for visitors who prefer reduced
 * motion. The class is set on <html> before first paint by `themeScript`.
 */
export const CALM_CLASS = "calm";
/** Hides intro elements until the hero intro timeline takes over (home page only). */
export const INTRO_CLASS = "intro";

export function isCalm(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains(CALM_CLASS);
}

/** Runs synchronously in <head>, before the first paint. */
export const motionBootScript = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion:reduce)').matches){d.classList.add('${CALM_CLASS}')}else if(location.pathname==='/'){d.classList.add('${INTRO_CLASS}');setTimeout(function(){d.classList.remove('${INTRO_CLASS}')},5000)}})()`;
