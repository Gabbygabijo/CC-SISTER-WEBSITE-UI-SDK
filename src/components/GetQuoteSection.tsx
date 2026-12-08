import { Field, FieldError, FieldLabel } from '@ui-sdk/react/field';
import { Input } from '@ui-sdk/react/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import { Textarea } from '@ui-sdk/react/textarea';
import { AnimatePresence, motion } from 'motion/react';
import { type FormEvent, useRef, useState } from 'react';
import { EASE_OUT, VIEWPORT_ONCE } from '../lib/motion';
import { submitQuote, validateQuoteFields } from '../lib/quoteSubmission';
import { ActionButton } from './Button';
import { Container } from './Container';
import {
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  EmailIcon,
  LocationPinIcon,
  PhoneIcon,
} from './Icons';
import { SectionHeader } from './SectionHeader';

const SERVICE_OPTIONS = [
  'Regular Home Cleaning',
  'End of Tenancy Cleaning',
  'Laundry & Ironing',
  'One-off / Deep Cleaning',
  'Commercial Cleaning',
] as const;

interface QuoteFormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  notes: string;
}

const INITIAL_FORM: QuoteFormState = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  notes: '',
};

export function GetQuoteSection() {
  const [form, setForm] = useState<QuoteFormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const attempt = useRef<{ fingerprint: string; id: string } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pendingRef.current) return;

    const validation = validateQuoteFields(form);
    if (validation) {
      setErrorMessage(validation);
      return;
    }

    const fingerprint = JSON.stringify(form);
    if (!attempt.current || attempt.current.fingerprint !== fingerprint) {
      attempt.current = { fingerprint, id: crypto.randomUUID() };
    }

    pendingRef.current = true;
    setPending(true);
    setErrorMessage('');
    try {
      await submitQuote(form, attempt.current.id);
      setSubmitted(true);
    } catch (error) {
      setErrorMessage(
        error instanceof Error && error.name !== 'TimeoutError'
          ? error.message
          : 'We could not confirm receipt. Please try again; your details are preserved.',
      );
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  };

  const updateField = (field: keyof QuoteFormState, value: string) => {
    attempt.current = null;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    attempt.current = null;
    setForm(INITIAL_FORM);
    setSubmitted(false);
    setErrorMessage('');
  };

  return (
    <section
      id="quote"
      className="scroll-mt-12 bg-surface py-16 sm:py-20 lg:py-22"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,496px)_minmax(0,1fr)] lg:items-start lg:gap-x-14 lg:gap-y-0 xl:gap-x-24">
          <div className="lg:col-start-1 lg:row-start-1">
            <SectionHeader
              eyebrow="Get a quote"
              title="Ready for a Cleaner, More Comfortable Home?"
              titleClassName="max-w-125.25"
            />
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
              className="type-lead mt-4 max-w-112.75 text-[16px] leading-relaxed sm:mt-6 sm:text-[18px] lg:mt-7 lg:text-[20px]"
            >
              Tell us what you need, and let us help you find the right cleaning
              service for your home.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
            className="rounded-card border border-line-soft bg-surface p-6 shadow-xs sm:p-9 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:px-10 lg:py-12.5"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="flex min-h-105 flex-col items-center justify-center px-2 py-8 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-tint text-brand">
                    <CheckCircleIcon className="h-8 w-8" />
                  </div>
                  <h3 className="type-card-title mt-5 text-[22px] sm:text-[24px]">
                    Quote Request Accepted
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-body sm:text-[16px]">
                    Thank you,{' '}
                    <span className="font-medium text-ink">{form.fullName}</span>.
                    Your request for{' '}
                    <span className="font-medium text-ink">{form.service}</span>{' '}
                    has been received. Our team will use{' '}
                    <span className="font-medium text-ink">{form.email}</span>{' '}
                    to reply.
                  </p>
                  <ActionButton
                    variant="outline"
                    size="md"
                    onClick={handleReset}
                    className="mt-7"
                  >
                    Send Another Enquiry
                  </ActionButton>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSubmit}
                  aria-busy={pending}
                >
                  <div className="flex flex-col gap-5.5 sm:gap-7.25">
                    <Field
                      name="fullName"
                      disabled={pending}
                      className="gap-1.5"
                    >
                      <FieldLabel className="text-[15px] font-normal text-ink sm:text-[16px]">
                        Full Name
                      </FieldLabel>
                      <Input
                        id="quote-full-name"
                        type="text"
                        required
                        pattern=".*\S.*"
                        value={form.fullName}
                        onValueChange={(value) => updateField('fullName', value)}
                        placeholder="Enter your name"
                        className="h-11.5 w-full rounded-card-sm border border-line bg-surface px-3.75 text-[14px] text-ink placeholder:text-ink-subtle transition-colors focus:border-brand focus:outline-none data-disabled:cursor-not-allowed data-disabled:opacity-60 data-invalid:border-red-600"
                      />
                      <FieldError
                        match="valueMissing"
                        className="text-[13px] font-medium text-red-600"
                      >
                        Please enter your full name.
                      </FieldError>
                      <FieldError
                        match="patternMismatch"
                        className="text-[13px] font-medium text-red-600"
                      >
                        Please enter your full name.
                      </FieldError>
                    </Field>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5">
                      <Field
                        name="email"
                        disabled={pending}
                        className="gap-1.5"
                      >
                        <FieldLabel className="text-[15px] font-normal text-ink sm:text-[16px]">
                          Email Address
                        </FieldLabel>
                        <Input
                          id="quote-email"
                          type="email"
                          required
                          value={form.email}
                          onValueChange={(value) => updateField('email', value)}
                          placeholder="Enter your email"
                          className="h-11.5 w-full rounded-card-sm border border-line bg-surface px-3.75 text-[14px] text-ink placeholder:text-ink-subtle transition-colors focus:border-brand focus:outline-none data-disabled:cursor-not-allowed data-disabled:opacity-60 data-invalid:border-red-600"
                        />
                        <FieldError
                          match="valueMissing"
                          className="text-[13px] font-medium text-red-600"
                        >
                          Please enter your email address.
                        </FieldError>
                        <FieldError
                          match="typeMismatch"
                          className="text-[13px] font-medium text-red-600"
                        >
                          Please enter a valid email address.
                        </FieldError>
                      </Field>

                      <Field
                        name="phone"
                        disabled={pending}
                        className="gap-1.5"
                      >
                        <FieldLabel className="text-[15px] font-normal text-ink sm:text-[16px]">
                          Phone Number
                        </FieldLabel>
                        <Input
                          id="quote-phone"
                          type="tel"
                          value={form.phone}
                          onValueChange={(value) => updateField('phone', value)}
                          placeholder="Enter your phone number"
                          className="h-11.5 w-full rounded-card-sm border border-line bg-surface px-3.75 text-[14px] text-ink placeholder:text-ink-subtle transition-colors focus:border-brand focus:outline-none data-disabled:cursor-not-allowed data-disabled:opacity-60"
                        />
                      </Field>
                    </div>

                    <Field
                      name="service"
                      disabled={pending}
                      className="gap-1.5"
                    >
                      <FieldLabel className="text-[15px] font-normal text-ink sm:text-[16px]">
                        Service required
                      </FieldLabel>
                      <Select
                        items={[...SERVICE_OPTIONS]}
                        required
                        placeholder="Select Service"
                        value={form.service || null}
                        onValueChange={(value) =>
                          updateField(
                            'service',
                            typeof value === 'string' ? value : '',
                          )
                        }
                      >
                        <SelectTrigger
                          id="quote-service"
                          className="h-11.5 w-full rounded-card-sm border border-line bg-surface px-4 text-[14px] font-normal text-ink transition-colors hover:bg-surface focus:border-brand focus-visible:border-brand data-disabled:cursor-not-allowed data-disabled:opacity-60 data-open:border-brand data-invalid:border-red-600"
                        >
                          <SelectValue className="truncate data-placeholder:text-ink-subtle" />
                          <ChevronDownIcon className="h-5 w-5 shrink-0 text-ink-subtle" />
                        </SelectTrigger>

                        <SelectContent
                          sideOffset={6}
                          className="min-w-(--anchor-width) rounded-card-sm border border-line bg-surface p-1.5 shadow-md"
                        >
                          {SERVICE_OPTIONS.map((option) => (
                            <SelectItem
                              key={option}
                              value={option}
                              className="flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-[14px] text-ink data-highlighted:bg-surface-tint data-selected:font-medium data-selected:text-brand-hover"
                            >
                              <span>{option}</span>
                              <SelectItemIndicator className="text-brand-hover">
                                <CheckIcon className="h-4 w-4" />
                              </SelectItemIndicator>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FieldError
                        match="valueMissing"
                        className="text-[13px] font-medium text-red-600"
                      >
                        Please select a cleaning service.
                      </FieldError>
                    </Field>

                    <Field
                      name="notes"
                      disabled={pending}
                      className="gap-1.5"
                    >
                      <FieldLabel className="text-[15px] font-normal text-ink sm:text-[16px]">
                        Additional information (optional)
                      </FieldLabel>
                      <Textarea
                        id="quote-notes"
                        rows={4}
                        value={form.notes}
                        onValueChange={(value) => updateField('notes', value)}
                        placeholder="Number of bedrooms and bathrooms, preferred days, anything we should know"
                        className="min-h-26.5 w-full resize-y rounded-card-sm border border-line bg-surface px-4 py-3 text-[14px] leading-relaxed text-ink placeholder:text-ink-subtle transition-colors focus:border-brand focus:outline-none data-disabled:cursor-not-allowed data-disabled:opacity-60"
                      />
                    </Field>
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="mt-4 text-[13.5px] font-medium text-red-600"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <ActionButton
                    type="submit"
                    variant="primary"
                    size="full"
                    disabled={pending}
                    focusableWhenDisabled={pending}
                    data-agent-confirm="Submits your cleaning quote enquiry"
                    className="mt-7 data-disabled:cursor-wait data-disabled:opacity-75 sm:mt-8.5"
                  >
                    {pending ? 'Sending enquiry…' : 'Request a free Quote'}
                  </ActionButton>

                  <p className="mt-3.5 text-center text-[13px] leading-snug text-ink-subtle sm:mt-4 sm:text-[14px]">
                    Free, no obligation. We only use your details to reply to
                    this enquiry.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            id="contact"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT }}
            className="scroll-mt-12 border-t border-brand pt-7 sm:pt-8 lg:col-start-1 lg:row-start-2 lg:mt-14"
          >
            <p className="type-eyebrow">Contact Us</p>

            <div className="mt-7 flex flex-col gap-7 sm:mt-10 sm:gap-9">
              <div className="flex items-start gap-3.5">
                <LocationPinIcon className="mt-0.5 h-6.5 w-6.5 shrink-0 text-brand" />
                <div>
                  <h3 className="text-[17px] font-semibold leading-snug text-ink-strong sm:text-[20px]">
                    Our Address
                  </h3>
                  <p className="mt-0.5 max-w-88.5 text-[15px] leading-normal text-ink-strong sm:text-[16px]">
                    Cleaning Circle Suite 229 295 Chiswick High Road Chiswick,
                    W4 4HH UK
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <PhoneIcon className="mt-1 h-5.5 w-5.5 shrink-0 text-brand" />
                <div>
                  <h3 className="text-[17px] font-semibold leading-snug text-ink-strong sm:text-[20px]">
                    Telephone
                  </h3>
                  <a
                    href="tel:02081447173"
                    className="mt-0.5 inline-block text-[15px] leading-normal text-ink-strong transition-colors hover:text-brand sm:text-[16px]"
                  >
                    020 8144 7173
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <EmailIcon className="mt-1 h-5.5 w-5.5 shrink-0 text-brand" />
                <div>
                  <h3 className="text-[17px] font-semibold leading-snug text-ink-strong sm:text-[20px]">
                    E-mail
                  </h3>
                  <a
                    href="mailto:help@cleaning-circle.co.uk"
                    className="mt-0.5 inline-block text-[15px] leading-normal text-ink-strong transition-colors hover:text-brand sm:text-[16px]"
                  >
                    help@cleaning-circle.co.uk
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
