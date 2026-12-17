import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@ui-sdk/react/collapsible';
import { motion } from 'motion/react';
import { useState } from 'react';
import { SPRING_SNAPPY } from '../lib/motion';
import { BrandLogo } from './BrandLogo';
import { ActionButton } from './Button';
import { Container } from './Container';
import {
  CloseIcon,
  EmailIcon,
  MenuIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#home');
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const indicatorHref = hoveredHref ?? activeHref;

  return (
    <Collapsible
      open={mobileMenuOpen}
      onOpenChange={setMobileMenuOpen}
      render={<header className="relative z-30 bg-surface" />}
    >
      <Container className="relative">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 pt-2 pb-1 text-[9.5px] text-ink min-[400px]:gap-x-3 min-[400px]:text-[10.5px] sm:justify-end sm:gap-x-6 sm:py-2 sm:text-[13px] lg:h-9 lg:gap-x-7 lg:py-0 lg:text-[16px]">
          <a
            href="https://wa.me/447565435165"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp 075 6543 5165"
            className="inline-flex items-center gap-1 whitespace-nowrap transition-opacity hover:opacity-75 sm:gap-1.5"
          >
            <WhatsAppIcon className="h-3 w-3 shrink-0 sm:h-4 sm:w-4 lg:h-5 lg:w-5" />
            <span>075 6543 5165</span>
          </a>

          <a
            href="tel:02081447173"
            className="inline-flex items-center gap-1 whitespace-nowrap transition-opacity hover:opacity-75 sm:gap-1.5"
          >
            <PhoneIcon className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4" />
            <span>020 8144 7173</span>
          </a>

          <a
            href="mailto:help@cleaning-circle.co.uk"
            className="inline-flex items-center gap-1 whitespace-nowrap transition-opacity hover:opacity-75"
          >
            <EmailIcon className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4" />
            <span>help@cleaning-circle.co.uk</span>
          </a>
        </div>

        <div className="flex h-16 items-center justify-between lg:h-21">
          <motion.a
            href="#home"
            onClick={() => setActiveHref('#home')}
            whileHover={{ scale: 1.05, rotate: -3 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            className="inline-flex items-center lg:absolute lg:left-12 lg:top-2.25 xl:left-16"
            aria-label="Cleaning Circle Home"
          >
            <BrandLogo size="responsive" />
          </motion.a>

          <nav
            aria-label="Primary"
            className="ml-auto hidden items-center lg:flex"
            onMouseLeave={() => setHoveredHref(null)}
          >
            <ul className="flex items-center gap-5.5 xl:gap-7.5">
              {NAV_LINKS.map((link) => {
                const isHighlighted = indicatorHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onMouseEnter={() => setHoveredHref(link.href)}
                      onFocus={() => setHoveredHref(link.href)}
                      onBlur={() => setHoveredHref(null)}
                      onClick={() => setActiveHref(link.href)}
                      className={[
                        'relative whitespace-nowrap py-1.5 text-[15px] font-normal transition-colors xl:text-[16px]',
                        isHighlighted ? 'text-brand' : 'text-ink hover:text-brand',
                      ].join(' ')}
                    >
                      {link.label}
                      {isHighlighted && (
                        <motion.span
                          layoutId="navbar-active-indicator"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <ActionButton
              href="#quote"
              variant="primary"
              size="md"
              className="ml-6 xl:ml-8.5"
            >
              Get a Quote
            </ActionButton>
          </nav>

          <div className="ml-auto flex items-center gap-2.5 lg:hidden">
            <ActionButton href="#quote" variant="primary" size="sm">
              Get a Quote
            </ActionButton>

            <CollapsibleTrigger
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="inline-flex h-9 w-9 min-h-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface p-0 text-ink transition-colors hover:border-brand hover:bg-surface hover:text-brand active:scale-95"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </CollapsibleTrigger>
          </div>
        </div>
      </Container>

      <CollapsiblePanel
        render={<nav aria-label="Mobile navigation" />}
        className="overflow-hidden border-t border-line bg-surface shadow-sm lg:hidden"
      >
        <ul className="flex flex-col gap-3 px-5 py-4 sm:px-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => {
                  setActiveHref(link.href);
                  setMobileMenuOpen(false);
                }}
                className={[
                  'block py-1 text-[15px] font-normal transition-colors',
                  activeHref === link.href
                    ? 'font-medium text-brand'
                    : 'text-ink hover:text-brand',
                ].join(' ')}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </CollapsiblePanel>
    </Collapsible>
  );
}
