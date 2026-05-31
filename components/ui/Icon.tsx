import type { SVGProps } from "react";

export type IconName =
  | "cpu"
  | "layers"
  | "antenna"
  | "wifi"
  | "cloud"
  | "code"
  | "github"
  | "linkedin"
  | "mail"
  | "arrow-down"
  | "arrow-up-right"
  | "arrow-left"
  | "menu"
  | "close"
  | "map-pin"
  | "external";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

/**
 * Lightweight inline-SVG icon set. Stroke-based (Lucide style) for UI icons,
 * filled for brand marks. No external icon dependency.
 */
export function Icon({ name, size = 20, ...props }: IconProps) {
  const stroke = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };

  const brand = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true,
    ...props,
  };

  switch (name) {
    case "cpu":
      return (
        <svg {...stroke}>
          <rect x="6" y="6" width="12" height="12" rx="1.5" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
          <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
        </svg>
      );
    case "layers":
      return (
        <svg {...stroke}>
          <path d="M12 3 3 8l9 5 9-5-9-5Z" />
          <path d="m3 13 9 5 9-5" />
          <path d="m3 18 9 5 9-5" opacity="0.55" />
        </svg>
      );
    case "antenna":
      return (
        <svg {...stroke}>
          <path d="M5 9a7 7 0 0 1 14 0" opacity="0.6" />
          <path d="M7.5 10.5a4 4 0 0 1 9 0" />
          <circle cx="12" cy="11" r="1.5" />
          <path d="M12 12.5 10 22m2-9.5L14 22" />
        </svg>
      );
    case "wifi":
      return (
        <svg {...stroke}>
          <path d="M2.5 9a15 15 0 0 1 19 0" />
          <path d="M5.5 12.5a10 10 0 0 1 13 0" />
          <path d="M8.5 16a5 5 0 0 1 7 0" />
          <path d="M12 19.5h.01" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...stroke}>
          <path d="M17.5 18a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.3 10.2 3.75 3.75 0 0 0 7 18Z" />
        </svg>
      );
    case "code":
      return (
        <svg {...stroke}>
          <path d="m8 6-6 6 6 6" />
          <path d="m16 6 6 6-6 6" />
          <path d="m13.5 4-3 16" />
        </svg>
      );
    case "mail":
      return (
        <svg {...stroke}>
          <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
          <path d="m3 6.5 9 6 9-6" />
        </svg>
      );
    case "arrow-down":
      return (
        <svg {...stroke}>
          <path d="M12 4v16" />
          <path d="m6 14 6 6 6-6" />
        </svg>
      );
    case "arrow-up-right":
      return (
        <svg {...stroke}>
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </svg>
      );
    case "arrow-left":
      return (
        <svg {...stroke}>
          <path d="M19 12H5" />
          <path d="m11 18-6-6 6-6" />
        </svg>
      );
    case "external":
      return (
        <svg {...stroke}>
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
        </svg>
      );
    case "map-pin":
      return (
        <svg {...stroke}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "menu":
      return (
        <svg {...stroke}>
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      );
    case "close":
      return (
        <svg {...stroke}>
          <path d="M6 6 18 18M18 6 6 18" />
        </svg>
      );
    case "github":
      return (
        <svg {...brand}>
          <path d="M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.52.1.71-.23.71-.5l-.01-1.77c-2.92.63-3.54-1.4-3.54-1.4-.48-1.22-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.06.07 1.61 1.09 1.61 1.09.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.27-4.78-1.17-4.78-5.18 0-1.15.41-2.08 1.08-2.82-.11-.27-.47-1.34.1-2.78 0 0 .88-.28 2.88 1.07a9.96 9.96 0 0 1 5.24 0c2-1.35 2.88-1.07 2.88-1.07.57 1.44.21 2.51.1 2.78.68.74 1.08 1.67 1.08 2.82 0 4.02-2.46 4.9-4.8 5.16.38.33.71.97.71 1.96l-.01 2.91c0 .28.19.61.72.5A10.5 10.5 0 0 0 12 1.5Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...brand}>
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
        </svg>
      );
    default:
      return null;
  }
}
