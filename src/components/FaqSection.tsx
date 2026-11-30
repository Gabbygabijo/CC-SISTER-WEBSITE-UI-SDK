import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@ui-sdk/react/accordion';
import { motion } from 'motion/react';
import { EASE_OUT, VIEWPORT_ONCE } from '../lib/motion';
import { Container } from './Container';
import { PlusIcon } from './Icons';
import { SectionHeader } from './SectionHeader';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const LEFT_FAQS: FaqItem[] = [
  {
    id: 'arrange-cleaning',
    question: 'How do I arrange a cleaning?',
    answer:
      'Simply fill in our quick quote form below or call us on 020 8059 3982. Share your postcode, home size, and the service you need, and we will send a clear, no-obligation quote.',
  },
  {
    id: 'services-provided',
    question: 'What cleaning services do you provide?',
    answer:
      'We offer Regular Home Cleaning (weekly or fortnightly), End of Tenancy Cleaning, and Laundry & Ironing across London.',
  },
  {
    id: 'change-or-cancel',
    question: 'Can I change or cancel a booking?',
    answer:
      'Yes — you can reschedule or pause a visit easily. Just let us know in advance and we will arrange a time that works around your schedule.',
  },
];

const RIGHT_FAQS: FaqItem[] = [
  {
    id: 'regular-cleaning',
    question: 'Can I arrange regular cleaning?',
    answer:
      'Yes. We can set up weekly or fortnightly visits with the same trusted cleaner wherever possible so your home stays consistently fresh.',
  },
  {
    id: 'cleaning-products',
    question: 'Do I need to provide cleaning products?',
    answer:
      'For regular cleans, cleaners typically use the products and equipment already in your home so surfaces are cared for the way you prefer. For end of tenancy cleans, we can bring full supplies on request.',
  },
  {
    id: 'price-calculated',
    question: 'How is the cleaning price calculated?',
    answer:
      'Your quote is based on the number of bedrooms and bathrooms, the type of service, and how often you would like us to visit — with transparent pricing agreed upfront.',
  },
];

function FaqAccordionCard({
  item,
  delay,
}: {
  item: FaqItem;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.45, delay, ease: EASE_OUT }}
    >
      <AccordionItem
        value={item.id}
        className="rounded-card-sm border-b-0 bg-surface-faq transition-colors duration-200 hover:bg-[#e1e5ad]"
      >
        <AccordionHeader className="m-0">
          <AccordionTrigger className="cc-faq-trigger group flex min-h-18 w-full cursor-pointer items-center justify-between gap-4 rounded-card-sm border-0 bg-transparent px-5 py-4 text-left text-[15px] font-normal leading-snug text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:min-h-19.5 sm:px-6 sm:py-4.75 sm:text-[16px]">
            <span>{item.question}</span>

            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white bg-surface text-brand transition-transform duration-200 group-data-open:rotate-45 sm:h-10 sm:w-10">
              <PlusIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
            </span>
          </AccordionTrigger>
        </AccordionHeader>

        <AccordionPanel className="pb-0 text-[14.5px] font-normal leading-relaxed text-ink-body sm:text-[15px]">
          <p className="px-5 pb-5 sm:px-6">{item.answer}</p>
        </AccordionPanel>
      </AccordionItem>
    </motion.div>
  );
}

export function FaqSection() {
  return (
    <section
      id="faqs"
      className="scroll-mt-12 bg-surface-tint py-16 sm:py-20 lg:py-21.5"
    >
      <Container>
        <SectionHeader
          eyebrow="FAQs"
          title="Questions? We’ve Got Answers."
          titleClassName="max-w-141.25"
        />

        <Accordion
          aria-label="Frequently asked questions"
          className="mt-8 flex max-w-none flex-col gap-4 border-t-0 sm:mt-10 sm:gap-5 lg:mt-12.75 lg:flex-row lg:items-start lg:gap-16"
        >
          <div className="flex flex-1 flex-col gap-4 sm:gap-5">
            {LEFT_FAQS.map((item, idx) => (
              <FaqAccordionCard key={item.id} item={item} delay={idx * 0.06} />
            ))}
          </div>

          <div className="flex flex-1 flex-col gap-4 sm:gap-5">
            {RIGHT_FAQS.map((item, idx) => (
              <FaqAccordionCard
                key={item.id}
                item={item}
                delay={0.12 + idx * 0.06}
              />
            ))}
          </div>
        </Accordion>
      </Container>
    </section>
  );
}
