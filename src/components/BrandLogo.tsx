interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <img
      src="/images/ngyouthsdgs-logo.png"
      alt="NGYouthSDGs — Network of Youth for Sustainable Initiative"
      className={`h-10 w-auto object-contain select-none ${
        inverted ? 'brightness-0 invert' : ''
      }`}
    />
  );
}
