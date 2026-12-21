import type { SocialNetwork } from "@/config/site";

/** Hidden sprite with the shared arrow symbol. Render once per page. */
export function SvgSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="ar" viewBox="0 0 16 16">
        <path d="M4 12l8-8M5.5 4H12v6.5" />
      </symbol>
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg>
      <use href="#ar" />
    </svg>
  );
}

export function ChevronLeft() {
  return (
    <svg viewBox="0 0 16 16">
      <path d="M10 3L5 8l5 5" />
    </svg>
  );
}

export function ChevronRight() {
  return (
    <svg viewBox="0 0 16 16">
      <path d="M6 3l5 5-5 5" />
    </svg>
  );
}

const socialPaths: Record<SocialNetwork, React.ReactNode> = {
  Behance: (
    <path d="M3 6h5.5a3 3 0 0 1 0 6H3zM3 12h6a3.2 3.2 0 0 1 0 6.500H3zM15 7h5.500M22 14.500h-7.500a3.700 3.700 0 1 1 7.500 0M14.500 14.500a3.700 3.700 0 0 0 7 1.800" />
  ),
  Dribbble: (
    <>
      <circle cx="12" cy="12" r="9.500" />
      <path d="M8 3.500c4 4.500 6.500 10 7.500 17M2.600 10.500c7 .3 12.500-1.300 16.300-5M5 18.500c3.500-6 9.500-8 16.400-6" />
    </>
  ),
  LinkedIn: (
    <>
      <rect x="2.500" y="2.500" width="19" height="19" rx="4.500" />
      <path d="M7.500 10.500v6.500M7.500 7v.1M11.500 17v-6.500M11.500 13.500a2.600 2.600 0 0 1 5.200 0V17" />
    </>
  ),
};

export function SocialIcon({ network }: { network: SocialNetwork }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {socialPaths[network]}
    </svg>
  );
}

export function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

export function HomeIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3.5 9 10 3.5 16.5 9v7a1 1 0 0 1-1 1h-3.5v-4.5h-4V17H4.5a1 1 0 0 1-1-1z" />
    </svg>
  );
}

export function GlobeIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="7.25" />
      <path d="M2.75 10h14.5M10 2.75c2 2 3 4.5 3 7.25s-1 5.25-3 7.25c-2-2-3-4.5-3-7.25s1-5.25 3-7.25" />
    </svg>
  );
}

/** The VOYDZ "D" mark (from src/assets/D.svg), inlined so it stays sharp and needs no request. */
export function LogoMark() {
  return (
    <svg viewBox="0 0 316.32 419.33" width="23" height="30" aria-hidden="true">
      <path fill="#f05822" d="M247.61,419.33H106.27c0-.77.08-1.55.08-2.32q0-50.16,0-100.32v-2.25h2.21c21.89,0,43.78,0,65.66,0a34.4,34.4,0,0,0,7.57-.87c19.34-4.5,32.08-20.64,32.09-40.63q0-64.17,0-128.32a46.24,46.24,0,0,0-.6-7.62,41,41,0,0,0-40.4-34H108.7c-.75,0-1.5-.07-2.34-.11v-2.35q0-49.08,0-98.15c0-.78,0-1.55-.08-2.33H256.94A8.65,8.65,0,0,0,258,.44a77.18,77.18,0,0,1,35.64,20.83c15.18,15.61,22.69,34.41,22.69,56.2q0,131.31-.06,262.63a84.08,84.08,0,0,1-1.4,15.53,78.34,78.34,0,0,1-59.33,62C252.91,418.29,250.25,418.78,247.61,419.33Z" />
      <path fill="#583e97" d="M104.69,208.9V311.72c0,2.54,0,2.54-2.48,2.54H38.71c-18.36,0-35.09-14.15-38-32.25A48.21,48.21,0,0,1,0,274.24Q0,208.33,0,142.43a39.29,39.29,0,0,1,33.64-38.72,41.6,41.6,0,0,1,5.8-.45q31.41,0,62.82,0c2.42,0,2.43,0,2.43,2.51Z" />
    </svg>
  );
}
