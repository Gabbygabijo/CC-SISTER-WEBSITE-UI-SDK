import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from '@ui-sdk/react/carousel';
import { motion } from 'motion/react';
import { EASE_OUT, SPRING_GENTLE, VIEWPORT_ONCE } from '../lib/motion';
import { Container } from './Container';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  TrustpilotStars,
  TrustpilotWordmark,
} from './Icons';
import { SectionHeader } from './SectionHeader';

interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  service: string;
  quote: string;
}

const TESTIMONIAL_PAGES: TestimonialItem[][] = [
  [
    {
      id: 'mitchel-1',
      name: 'Mitchel S.',
      initials: 'MS',
      avatarBg: 'bg-surface-faq text-brand-hover',
      service: 'Ironing and Laundry Service',
      quote:
        '“Cleaning Circle makes every interaction easy, their rates are fair and they make the scheduling process completely stress free.”',
    },
    {
      id: 'claire-1',
      name: 'Claire H.',
      initials: 'CH',
      avatarBg: 'bg-surface-areas text-brand-hover',
      service: 'Regular Home Cleaning',
      quote:
        '“Reliable domestic and office cleaning services designed around your schedule, with transparent pricing and spotless results every time.”',
    },
    {
      id: 'daniel-1',
      name: 'Daniel R.',
      initials: 'DR',
      avatarBg: 'bg-surface-faq text-brand-hover',
      service: 'End of Tenancy Cleaning',
      quote:
        '“Booking our end of tenancy clean was effortless. The team arrived right on time and left every room looking brand new.”',
    },
  ],
  [
    {
      id: 'sophie-2',
      name: 'Sophie W.',
      initials: 'SW',
      avatarBg: 'bg-surface-areas text-brand-hover',
      service: 'Fortnightly Home Cleaning',
      quote:
        '“Having the same friendly cleaner every fortnight makes such a difference. Everything is consistently fresh when we get home.”',
    },
    {
      id: 'oliver-2',
      name: 'Oliver T.',
      initials: 'OT',
      avatarBg: 'bg-surface-faq text-brand-hover',
      service: 'Regular Home Cleaning',
      quote:
        '“Clear quote upfront with zero surprises. Communication has been responsive from our very first enquiry.”',
    },
    {
      id: 'amara-2',
      name: 'Amara K.',
      initials: 'AK',
      avatarBg: 'bg-surface-areas text-brand-hover',
      service: 'Ironing and Laundry Service',
      quote:
        '“Everything comes back neatly pressed and folded. It has given us our Sunday evenings back completely.”',
    },
  ],
  [
    {
      id: 'hannah-3',
      name: 'Hannah B.',
      initials: 'HB',
      avatarBg: 'bg-surface-faq text-brand-hover',
      service: 'Weekly Home Cleaning',
      quote:
        '“Super thorough in the kitchen and bathrooms, and always respectful of our home. Couldn’t recommend Cleaning Circle enough.”',
    },
    {
      id: 'george-3',
      name: 'George P.',
      initials: 'GP',
      avatarBg: 'bg-surface-areas text-brand-hover',
      service: 'End of Tenancy Cleaning',
      quote:
        '“Passed our inventory check without a single note. Worth every penny for the peace of mind on moving day.”',
    },
    {
      id: 'priya-3',
      name: 'Priya N.',
      initials: 'PN',
      avatarBg: 'bg-surface-faq text-brand-hover',
      service: 'Regular Home Cleaning',
      quote:
        '“Flexible whenever we need to adjust a day around work travel. Always professional, trustworthy, and detail-oriented.”',
    },
  ],
];

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="scroll-mt-12 bg-surface py-16 sm:py-20 lg:py-21.5"
    >
      <Container>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Testimonials"
            title="Trusted by Homes Like Yours"
            titleClassName="max-w-129"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
            className="flex flex-col items-start gap-2 md:items-end"
          >
            <TrustpilotWordmark className="h-6.5 w-auto sm:h-7.5" />
            <TrustpilotStars className="h-6.5 w-auto sm:h-7.5" />
          </motion.div>
        </div>

        <Carousel
          aria-label="Customer testimonials"
          loop
          className="mt-9 block max-w-none sm:mt-12 lg:mt-14.25"
        >
          <CarouselViewport className="-mx-3 overflow-hidden px-3 py-3">
            <CarouselContent className="gap-0">
              {TESTIMONIAL_PAGES.map((group, groupIndex) => (
                <CarouselItem
                  key={group[0].id}
                  aria-label={`Testimonials group ${groupIndex + 1} of ${TESTIMONIAL_PAGES.length}`}
                  className="basis-full shrink-0"
                >
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-4.75">
                    {group.map((item) => (
                      <motion.article
                        key={item.id}
                        whileHover={{ y: -4 }}
                        transition={SPRING_GENTLE}
                        className="flex min-h-56 flex-col rounded-testimonial border border-black/4 bg-surface px-6 py-7 shadow-testimonial transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(0,0,0,0.08)] sm:min-h-69.5 sm:px-6.25 sm:py-8.75"
                      >
                        <div className="flex flex-col gap-4">
                          <div className="flex items-center gap-2.75">
                            <div className="flex h-12.25 w-12.25 shrink-0 items-center justify-center rounded-full border-[0.6px] border-brand p-1">
                              <span
                                aria-hidden="true"
                                className={`flex h-full w-full items-center justify-center rounded-full text-[13px] font-semibold tracking-tight ${item.avatarBg}`}
                              >
                                {item.initials}
                              </span>
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-[16.4px] font-medium leading-tight text-ink">
                                {item.name}
                              </p>
                              <p className="mt-1 truncate text-[13.15px] font-normal leading-tight text-ink-body">
                                {item.service}
                              </p>
                            </div>
                          </div>

                          <TrustpilotStars className="h-5.75 w-auto self-start" />
                        </div>

                        <p className="type-quote mt-6 text-[15px] sm:mt-7 sm:text-[16px]">
                          {item.quote}
                        </p>
                      </motion.article>
                    ))}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </CarouselViewport>

          <div className="mt-8 flex items-center justify-center gap-3.5 sm:mt-11 lg:mt-13">
            <CarouselPrevious
              aria-label="Previous testimonials"
              className="inline-flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border border-line-soft bg-surface p-0 text-ink-body shadow-control transition-[colors,transform] duration-200 hover:scale-105 hover:border-brand hover:bg-surface hover:text-brand active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:h-15.5 sm:w-15.5"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </CarouselPrevious>

            <CarouselIndicatorGroup
              aria-label="Testimonial pages"
              className="flex items-center gap-1.25"
            >
              {TESTIMONIAL_PAGES.map((group, idx) => (
                <CarouselIndicator
                  key={group[0].id}
                  page={idx + 1}
                  aria-label={`Show testimonial group ${idx + 1}`}
                  className="h-2 w-[26px] cursor-pointer rounded-lg border-0 bg-[#d2d2d2] p-0 transition-[width,background-color,transform] duration-200 hover:scale-110 data-selected:w-[27px] data-selected:border-0 data-selected:bg-[#b9c32e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
              ))}
            </CarouselIndicatorGroup>

            <CarouselNext
              aria-label="Next testimonials"
              className="inline-flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border border-line-soft bg-surface p-0 text-ink-body shadow-control transition-[colors,transform] duration-200 hover:scale-105 hover:border-brand hover:bg-surface hover:text-brand active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:h-15.5 sm:w-15.5"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </CarouselNext>
          </div>
        </Carousel>
      </Container>
    </section>
  );
}
