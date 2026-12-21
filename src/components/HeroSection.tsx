import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { HeroImage } from '../assets/images';
import { EASE_OUT } from '../lib/motion';
import { ActionButton } from './Button';
import { Container } from './Container';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden bg-surface"
    >
      <motion.img
        src={HeroImage}
        alt="Cleaning Circle specialist wiping a marble coffee table in a bright living room"
        style={{ y: imageY, scale: imageScale, originX: 1 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="pointer-events-none absolute top-0 -right-38 h-120 w-auto max-w-none object-cover object-top will-change-transform sm:-right-46.25 sm:h-146.25 lg:inset-auto lg:top-[-4.4%] lg:right-[-8%] lg:h-[106%] lg:w-auto lg:min-w-[84%] lg:max-w-full lg:object-top-right xl:right-0"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full max-w-[82%] bg-linear-to-r from-black/44 via-black/26 via-58% to-transparent sm:max-w-136 lg:max-w-180 lg:from-white/98 lg:via-white/80 lg:via-45% lg:to-transparent"
      />

      <Container className="relative z-10 pb-22 pt-8 sm:pb-28 sm:pt-12 lg:min-h-158.5 lg:pb-41 lg:pt-18.25">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT }}
          className="type-hero-label mb-32 text-[11px] sm:mb-36 sm:text-[15px] lg:mb-12.25 lg:text-[16px]"
        >
          Residential cleaning
        </motion.p>

        <div className="max-w-56 min-[410px]:max-w-60 sm:max-w-85 md:max-w-100 lg:max-w-150.5">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
            className="type-hero-title text-[24px] leading-[1.15] text-white sm:text-[34px] md:text-[40px] lg:max-w-143 lg:text-[48px] lg:text-brand"
          >
            A Cleaner Home. A <br />Better Way to Live.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
            className="mt-3 text-[13px] font-normal leading-[1.45] text-neutral-900 sm:mt-5 sm:max-w-82 sm:text-[17px] md:max-w-98 md:text-[18px] lg:mt-6.5 lg:max-w-126.75 lg:text-[20px] lg:text-ink-body"
          >
            Enjoy a beautifully maintained home with reliable, professional
            cleaning services designed around your lifestyle and schedule.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34, ease: EASE_OUT }}
            className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-6 lg:mt-9.75 lg:gap-10"
          >
            <ActionButton href="#quote" variant="primary" size="lg">
              Get a Quote
            </ActionButton>

            <ActionButton href="#services" variant="outline" size="lg">
              Our Services
            </ActionButton>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
