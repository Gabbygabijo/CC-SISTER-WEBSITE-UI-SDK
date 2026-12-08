import logoSvg from '../assets/svgs/logo.svg';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'responsive';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-[50px] h-[50px]',
  md: 'w-[60px] h-[60px]',
  lg: 'w-[102px] h-[102px]',
  responsive: 'w-12.5 h-12.5 sm:w-14.5 sm:h-14.5 lg:w-25.5 lg:h-25.5',
} as const;

export function BrandLogo({ size = 'lg', className = '' }: BrandLogoProps) {
  return (
    <img
      src={logoSvg}
      alt="Cleaning Circle"
      width={102}
      height={102}
      draggable={false}
      className={`inline-block shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}
