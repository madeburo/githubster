import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 20, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

function StrokeSvg(props: IconProps) {
  return (
    <Svg
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  );
}

/* Filled feature and brand icons. */

export function FollowersIcon(props: IconProps) {
  return (
    <Svg fill="currentColor" {...props}>
      <circle cx="9" cy="7.5" r="3.75" />
      <path d="M1.75 19.25C1.75 15.8 5 13.5 9 13.5s7.25 2.3 7.25 5.75V20a1 1 0 0 1-1 1H2.75a1 1 0 0 1-1-1z" />
      <circle cx="17.25" cy="8.5" r="2.9" />
      <path d="M17.9 13.3c2.6.3 4.35 2.05 4.35 4.45V20a1 1 0 0 1-1 1h-3.4v-1.75c0-2.3-.95-4.3-2.6-5.7.8-.2 1.7-.3 2.65-.25" />
    </Svg>
  );
}

export function NotFollowingBackIcon(props: IconProps) {
  return (
    <Svg fill="currentColor" {...props}>
      <circle cx="9.5" cy="7.5" r="4" />
      <path d="M2 19.5c0-3.5 3.35-6 7.5-6 1.2 0 2.35.2 3.35.6A6.5 6.5 0 0 0 12 17.5c0 1.3.4 2.5 1.05 3.5H3a1 1 0 0 1-1-1z" />
      <path d="M18 13a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9m-2 3.75a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5z" />
    </Svg>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <Svg fill="currentColor" {...props}>
      <path d="M12 20.5s-8.5-4.9-8.5-11A4.75 4.75 0 0 1 12 6.6a4.75 4.75 0 0 1 8.5 2.9c0 6.1-8.5 11-8.5 11" />
    </Svg>
  );
}

export function GitHubIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
    </svg>
  );
}

/* Stroke icons — used for inline UI affordances. */

export function ArrowRightIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </StrokeSvg>
  );
}

export function ExternalLinkIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
    </StrokeSvg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </StrokeSvg>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </StrokeSvg>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11" />
    </StrokeSvg>
  );
}

export function SpinnerIcon(props: IconProps) {
  return (
    <Svg fill="none" {...props}>
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        opacity="0.25"
      />
      <path
        fill="currentColor"
        opacity="0.75"
        d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12z"
      />
    </Svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <path d="m12 2 3.1 6.45L22 9.44l-5 5.01 1.18 7.05L12 18.2l-6.18 3.3L7 14.45 2 9.44l6.9-.99z" />
    </StrokeSvg>
  );
}

export function ConnectionsIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <circle cx="9" cy="7" r="4" />
      <path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 3.3a4 4 0 0 1 0 7.4M18 14.4a5 5 0 0 1 4 4.9V21" />
    </StrokeSvg>
  );
}

export function RepeatIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3" />
    </StrokeSvg>
  );
}

export function RelationArrowIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <path d="M5 19 19 5M5 5h14v14" />
    </StrokeSvg>
  );
}

export function ChevronIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <path d="m9 6 6 6-6 6" />
    </StrokeSvg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <circle cx="11" cy="11" r="7.5" />
      <path d="m16.5 16.5 5 5" />
    </StrokeSvg>
  );
}

export function AtIcon(props: IconProps) {
  return (
    <StrokeSvg {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4.5 8.35" />
    </StrokeSvg>
  );
}
