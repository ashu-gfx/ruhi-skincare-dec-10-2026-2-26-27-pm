interface RuhiLogoProps {
  className?: string;
  color?: string;
}

export function RuhiLogo({ className = 'text-2xl', color = 'currentColor' }: RuhiLogoProps) {
  return (
    <span
      className={`ruhi-wordmark inline-flex items-center font-medium tracking-[-0.04em] select-none ${className}`}
      style={{ color }}
      aria-label="RUHI"
    >
      RUHI
    </span>
  );
}
