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

const TESTIMONIALS: TestimonialItem[] = [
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
    id: 'priya-3',
    name: 'Priya N.',
    initials: 'PN',
    avatarBg: 'bg-surface-faq text-brand-hover',
    service: 'Regular Home Cleaning',
    quote:
      '“Flexible whenever we need to adjust a day around work travel. Always professional, trustworthy, and detail-oriented.”',
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="scroll-mt-12 bg-surface py-11.25 sm:py-20 lg:py-21.5"
    >
      <Container>
        <div className="flex flex-col gap-3.5 md:flex-row md:items-end md:justify-between md:gap-5">
          <SectionHeader
            eyebrow="Testimonials"
            title="Trusted by Homes Like Yours"
            eyebrowClassName="max-sm:mb-4.75"
            titleClassName="max-w-73 max-sm:text-[16px] max-sm:leading-[1.25] sm:max-w-129"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
            className="flex flex-col items-start gap-1.5 sm:gap-2 md:items-end"
          >
            <TrustpilotWordmark className="h-6 w-auto sm:h-7.5" />
            <TrustpilotStars className="h-6 w-auto sm:h-7.5" />
          </motion.div>
        </div>

        <Carousel
          aria-label="Customer testimonials"
          slidesPerPage="auto"
          loop
          className="mt-1 sm:mt-12 lg:mt-14.25 block max-w-none"
        >
          <CarouselViewport className="-mx-3 overflow-hidden px-3 py-3">
            <CarouselContent className="gap-5 lg:gap-4.75">
              {TESTIMONIALS.map((item) => (
                <CarouselItem
                  key={item.id}
                  aria-label={`Testimonial from ${item.name}`}
                  className="basis-full shrink-0 md:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.375rem)/3)]"
                >
                  <motion.article
                    whileHover={{ y: -4 }}
                    transition={SPRING_GENTLE}
                    className="flex h-full min-h-62.75 flex-col rounded-[32.5px] border border-black/4 bg-surface px-5.75 py-8 shadow-testimonial transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(0,0,0,0.08)] sm:min-h-69.5 sm:rounded-testimonial sm:px-6.25 sm:py-8.75"
                  >
                    <div className="flex flex-col gap-3.5 sm:gap-4">
                      <div className="flex items-center gap-2.5 sm:gap-2.75">
                        <div className="flex h-11.25 w-11.25 shrink-0 items-center justify-center rounded-full border-[0.6px] border-brand p-1 sm:h-12.25 sm:w-12.25">
                          <span
                            aria-hidden="true"
                            className={`flex h-full w-full items-center justify-center rounded-full text-[12px] font-semibold tracking-tight sm:text-[13px] ${item.avatarBg}`}
                          >
                            {item.initials}
                          </span>
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-[14.84px] font-medium leading-tight text-ink sm:text-[16.4px]">
                            {item.name}
                          </p>
                          <p className="mt-1.5 truncate text-[11.87px] font-normal leading-tight text-ink-body sm:mt-1 sm:text-[13.15px]">
                            {item.service}
                          </p>
                        </div>
                      </div>

                      <TrustpilotStars className="h-5.25 w-auto self-start sm:h-5.75" />
                    </div>

                    <p className="type-quote mt-5.5 text-[14.44px] leading-[1.45] sm:mt-7 sm:text-[16px]">
                      {item.quote}
                    </p>
                  </motion.article>
                </CarouselItem>
              ))}
            </CarouselContent>
          </CarouselViewport>

          <div className="mt-1.5 flex items-center justify-center gap-3.5 sm:mt-8 lg:mt-10">
            <CarouselPrevious
              aria-label="Previous testimonials"
              className="inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-line-soft bg-surface p-0 text-ink-body shadow-control transition-[colors,transform] duration-200 hover:scale-105 hover:border-brand hover:bg-surface hover:text-brand active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:h-15.5 sm:w-15.5"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </CarouselPrevious>

            <CarouselIndicatorGroup
              aria-label="Testimonial pages"
              className="flex items-center gap-1 sm:gap-1.25"
            >
              {TESTIMONIALS.map((item, idx) => (
                <CarouselIndicator
                  key={item.id}
                  page={idx + 1}
                  aria-label={`Show testimonial ${idx + 1}`}
                  className="h-2 w-4.5 min-[400px]:w-5.5 cursor-pointer rounded-lg border-0 bg-line p-0 transition-[width,background-color,transform] duration-200 hover:scale-110 data-selected:w-5 min-[400px]:data-selected:w-6 sm:w-6.5 sm:data-selected:w-6.75 data-selected:border-0 data-selected:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
              ))}
            </CarouselIndicatorGroup>

            <CarouselNext
              aria-label="Next testimonials"
              className="inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-line-soft bg-surface p-0 text-ink-body shadow-control transition-[colors,transform] duration-200 hover:scale-105 hover:border-brand hover:bg-surface hover:text-brand active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:h-15.5 sm:w-15.5"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </CarouselNext>
          </div>
        </Carousel>
      </Container>
    </section>
  );
}
