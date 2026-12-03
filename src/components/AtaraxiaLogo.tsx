import React from "react";

interface AtaraxiaLogoProps {
  className?: string;
  size?: number;
}

/** Custom geometric layered-vault brand mark for Ataraxia. */
export function AtaraxiaLogo({ className = "", size = 32 }: AtaraxiaLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="9" fill="#0B5CFF" />
      <rect x="7" y="9" width="12" height="10" rx="2.5" fill="#FFFFFF" />
      <rect x="13" y="13" width="12" height="10" rx="2.5" fill="#93C5FD" fillOpacity="0.9" />
    </svg>
  );
}
