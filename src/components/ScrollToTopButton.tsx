import { Button } from '@ui-sdk/react/button';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { useState } from 'react';
import { SPRING_SNAPPY } from '../lib/motion';
import { ArrowUpIcon } from './Icons';

export interface ScrollToTopButtonProps {
  threshold?: number;
  className?: string;
}

export function ScrollToTopButton({
  threshold = 400,
  className = '',
}: ScrollToTopButtonProps) {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.scrollY > threshold;
    }
    return false;
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > threshold;
    setIsVisible((prev) => (prev !== shouldShow ? shouldShow : prev));
  });

  const handleScrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 16 }}
          transition={SPRING_SNAPPY}
          className="fixed bottom-6 right-6 z-40 sm:bottom-8 sm:right-8"
        >
          <Button
            onClick={handleScrollToTop}
            aria-label="Scroll back to top"
            title="Scroll to top"
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-brand p-0 text-white shadow-control transition-[colors,transform,shadow] duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-brand-hover hover:shadow-lg active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:h-12 sm:w-12 ${className}`}
          >
            <ArrowUpIcon className="h-5 w-5 sm:h-5.5 sm:w-5.5" strokeWidth={2.5} />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ScrollToTopButton;
