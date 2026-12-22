import { Button } from '@ui-sdk/react/button';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg' | 'full';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type AnchorButtonProps = BaseProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<'a'>, 'className' | 'children' | 'href'>;

type NativeButtonProps = BaseProps & {
  href?: never;
  type?: 'button' | 'submit' | 'reset';
} & Omit<
    ComponentPropsWithoutRef<typeof Button>,
    'className' | 'children' | 'type' | 'render'
  >;

export type ActionButtonProps = AnchorButtonProps | NativeButtonProps;

const BASE_CLASSES =
  'group relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full no-underline transition-[colors,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.97] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'border-0 bg-brand text-white hover:bg-brand hover:text-white',
  outline:
    'border border-brand bg-surface text-brand hover:bg-brand-tint hover:text-brand',
};

const SIZE_CLASSES: Record<ButtonSize, Record<ButtonVariant, string>> = {
  sm: {
    primary: 'h-auto px-4.5 py-2 text-[13px] font-medium',
    outline: 'h-auto px-4.5 py-2 text-[13px] font-medium',
  },
  md: {
    primary: 'h-11.5 w-38.25 px-0 text-[16px] font-medium',
    outline: 'h-11.5 px-6 text-[16px] font-medium',
  },
  lg: {
    primary:
      'h-9 w-28.25 px-0 text-[12.52px] font-medium leading-none sm:h-14 sm:w-49.5 sm:px-0 sm:text-[19.48px] sm:leading-6',
    outline:
      'h-9 w-26 px-0 text-[12.52px] font-medium leading-none sm:h-14 sm:w-45.75 sm:px-0 sm:text-[19.48px] sm:leading-6',
  },
  full: {
    primary:
      'h-12.5 w-full px-6 text-[17px] font-medium leading-6 sm:h-14 sm:text-[20px]',
    outline:
      'h-12.5 w-full px-6 text-[17px] font-medium leading-6 sm:h-14 sm:text-[20px]',
  },
};

function isAnchorProps(props: ActionButtonProps): props is AnchorButtonProps {
  return typeof props.href === 'string';
}

function getCombinedClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  className: string,
) {
  return `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size][variant]} ${className}`;
}

function ActionButtonContent({
  variant,
  children,
}: {
  variant: ButtonVariant;
  children: ReactNode;
}) {
  return (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full rounded-full bg-brand-hover transition-transform duration-300 ease-out group-hover:translate-x-0"
        />
      )}
      <span className="relative z-10">{children}</span>
    </>
  );
}

export function ActionButton(props: ActionButtonProps) {
  if (isAnchorProps(props)) {
    const {
      variant = 'primary',
      size = 'lg',
      children,
      className = '',
      href,
      ...anchorProps
    } = props;

    return (
      <Button
        render={<a href={href} {...anchorProps} />}
        className={getCombinedClassName(variant, size, className)}
      >
        <ActionButtonContent variant={variant}>{children}</ActionButtonContent>
      </Button>
    );
  }

  const {
    variant = 'primary',
    size = 'lg',
    children,
    className = '',
    type = 'button',
    ...buttonProps
  } = props;

  return (
    <Button
      type={type}
      className={getCombinedClassName(variant, size, className)}
      {...buttonProps}
    >
      <ActionButtonContent variant={variant}>{children}</ActionButtonContent>
    </Button>
  );
}
