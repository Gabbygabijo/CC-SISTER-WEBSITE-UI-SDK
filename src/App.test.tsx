import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { beforeEach, expect, test, vi } from 'vitest';
import indexHtml from '../index.html?raw';
import { App } from './App';
import { render as renderServer } from './entry-server';
import { submitQuote } from './lib/quoteSubmission';

vi.mock('./lib/quoteSubmission', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./lib/quoteSubmission')>();
  return {
    ...actual,
    submitQuote: vi.fn(),
  };
});

const mockSubmitQuote = vi.mocked(submitQuote);

let approveQuote = false;
const agent = createAgent({
  allow: (step) => !step.confirm || approveQuote,
});

beforeEach(() => {
  approveQuote = false;
  mockSubmitQuote.mockReset();
  mockSubmitQuote.mockResolvedValue(undefined);
});

test('renders interactive Cleaning Circle sections with keyboard and pointer support', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(screen.getAllByAltText('Cleaning Circle').length).toBeGreaterThanOrEqual(2);
  expect(
    screen.getByRole('heading', {
      level: 1,
      name: /A Cleaner Home\. A\s*Better Way to Live\./i,
    }),
  ).toBeTruthy();

  expect(
    screen.queryByRole('heading', { name: 'End of Tenancy Cleaning' }),
  ).toBeNull();
  expect(screen.getAllByText('£ 16')).toHaveLength(2);
  expect(screen.getAllByText('/ Per hour')).toHaveLength(2);

  const regularTrigger = screen.getByRole('button', {
    name: /What is typically included for Regular Home Cleaning/i,
  });
  expect(regularTrigger.getAttribute('aria-expanded')).toBe('true');

  const laundryTrigger = screen.getByRole('button', {
    name: /What is typically included for Laundry & Ironing/i,
  });
  expect(laundryTrigger.getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByText('Sorting & machine washing')).toBeTruthy();
  laundryTrigger.focus();
  await user.keyboard('{Enter}');
  expect(laundryTrigger.getAttribute('aria-expanded')).toBe('false');
  await user.keyboard('{Enter}');
  expect(laundryTrigger.getAttribute('aria-expanded')).toBe('true');
  expect(screen.queryByText(/End of Tenancy Cleaning/i)).toBeNull();
  expect(screen.queryByText(/end of tenancy/i)).toBeNull();

  const firstStep = screen.getByRole('button', { name: 'Tell Us What You Need' });
  const secondStep = screen.getByRole('button', { name: 'Receive Your Quote' });
  expect(firstStep.getAttribute('aria-pressed')).toBe('true');
  firstStep.focus();
  await user.keyboard('{ArrowRight}[Space]');
  expect(secondStep.getAttribute('aria-pressed')).toBe('true');
  expect(firstStep.getAttribute('aria-pressed')).toBe('false');

  const firstFaq = screen.getByRole('button', {
    name: 'How do I arrange a cleaning?',
  });
  const secondFaq = screen.getByRole('button', {
    name: 'Can I arrange regular cleaning?',
  });
  await user.click(firstFaq);
  expect(firstFaq.getAttribute('aria-expanded')).toBe('true');
  await user.click(secondFaq);
  expect(secondFaq.getAttribute('aria-expanded')).toBe('true');
  expect(firstFaq.getAttribute('aria-expanded')).toBe('false');

  expect(
    screen.getByRole('img', {
      name: 'Map of South West and West London cleaning service areas',
    }),
  ).toBeTruthy();
  expect(screen.queryByRole('tab', { name: 'Live Interactive Map' })).toBeNull();
  expect(screen.getByText('Richmond')).toBeTruthy();

  const menuTrigger = screen.getByRole('button', {
    name: 'Open navigation menu',
  });
  expect(menuTrigger.getAttribute('aria-expanded')).toBe('false');
  await user.click(menuTrigger);
  expect(menuTrigger.getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeTruthy();

  const nextTestimonials = screen.getByRole('button', {
    name: 'Next testimonials',
  });
  expect(nextTestimonials).toBeTruthy();
  const testimonialsRegion = screen.getByRole('region', {
    name: 'Customer testimonials',
  });
  expect(testimonialsRegion).toBeTruthy();
  const testimonialSlides = testimonialsRegion.querySelectorAll(
    '[data-slot="carousel-item"]',
  );
  expect(testimonialSlides).toHaveLength(7);
  testimonialSlides.forEach((slide) => {
    expect(slide.querySelectorAll('article')).toHaveLength(1);
  });
  expect(
    screen.getByRole('tablist', { name: 'Testimonial pages' }),
  ).toBeTruthy();

  const submitButton = screen.getByRole('button', { name: 'Request a free Quote' });
  expect(submitButton.hasAttribute('aria-disabled')).toBe(false);
  await user.click(submitButton);
  expect(screen.queryByText('Quote Request Accepted')).toBeNull();
  expect(screen.getByText('Please enter your full name.')).toBeTruthy();

  await user.type(screen.getByLabelText('Full Name'), 'Jane Doe');
  await user.type(screen.getByLabelText('Email Address'), 'not-an-email');
  await user.click(submitButton);
  expect(
    screen
      .getAllByText('Please enter a valid email address.')
      .some((el) => el.getAttribute('data-slot') === 'field-error'),
  ).toBe(true);

  await user.clear(screen.getByLabelText('Email Address'));
  await user.type(screen.getByLabelText('Email Address'), 'jane@example.com');
  await user.click(screen.getByRole('combobox', { name: 'Service required' }));
  const listbox = screen.getByRole('listbox');
  await user.click(within(listbox).getByText('Regular Home Cleaning'));
  await user.click(submitButton);

  expect(await screen.findByText('Quote Request Accepted')).toBeTruthy();
  expect(mockSubmitQuote).toHaveBeenCalledTimes(1);
  expect(mockSubmitQuote.mock.calls[0]?.[0]).toEqual({
    fullName: 'Jane Doe',
    email: 'jane@example.com',
    phone: '',
    service: 'Regular Home Cleaning',
    notes: '',
  });
  expect(mockSubmitQuote.mock.calls[0]?.[1]).toBeTruthy();

  await user.click(screen.getByRole('button', { name: 'Send Another Enquiry' }));
  expect(
    (await screen.findByLabelText<HTMLInputElement>('Full Name')).value,
  ).toBe('');
});

test('shows pending state, preserves form values on failure, and reuses submissionId until edited', async () => {
  const user = userEvent.setup();
  let rejectFirst!: (reason?: unknown) => void;
  mockSubmitQuote.mockImplementationOnce(
    () =>
      new Promise<void>((_resolve, reject) => {
        rejectFirst = reject;
      }),
  );

  render(<App />);

  await user.type(screen.getByLabelText('Full Name'), 'Jane Doe');
  await user.type(screen.getByLabelText('Email Address'), 'jane@example.com');
  await user.click(screen.getByRole('combobox', { name: 'Service required' }));
  await user.click(within(screen.getByRole('listbox')).getByText('Laundry & Ironing'));

  await user.click(screen.getByRole('button', { name: 'Request a free Quote' }));

  const pendingButton = await screen.findByRole('button', {
    name: 'Sending enquiry…',
  });
  expect(pendingButton.getAttribute('aria-disabled')).toBe('true');
  expect(screen.getByLabelText<HTMLInputElement>('Full Name').disabled).toBe(true);

  rejectFirst(new Error('Verification timed out. Please try again.'));
  const alert = await screen.findByRole('alert');
  expect(alert.textContent).toBe('Verification timed out. Please try again.');
  expect(screen.getByLabelText<HTMLInputElement>('Full Name').value).toBe('Jane Doe');

  mockSubmitQuote.mockRejectedValueOnce(new Error('Temporary outage'));
  await user.click(screen.getByRole('button', { name: 'Request a free Quote' }));
  expect((await screen.findByRole('alert')).textContent).toBe('Temporary outage');
  expect(mockSubmitQuote).toHaveBeenCalledTimes(2);
  expect(mockSubmitQuote.mock.calls[1]?.[1]).toBe(mockSubmitQuote.mock.calls[0]?.[1]);

  await user.type(screen.getByLabelText('Phone Number'), '02081447173');
  mockSubmitQuote.mockResolvedValueOnce(undefined);
  await user.click(screen.getByRole('button', { name: 'Request a free Quote' }));

  expect(await screen.findByText('Quote Request Accepted')).toBeTruthy();
  expect(mockSubmitQuote).toHaveBeenCalledTimes(3);
  expect(mockSubmitQuote.mock.calls[2]?.[1]).not.toBe(
    mockSubmitQuote.mock.calls[0]?.[1],
  );
});

test('exposes named controls to the agent bridge and gates quote submission', async () => {
  render(<App />);

  const components = agent
    .snapshot()
    .filter(
      (entry) =>
        !entry.offPage &&
        entry.component !== 'more' &&
        entry.component !== 'closed',
    );

  for (const entry of components) {
    expect(
      entry.label,
      `${entry.component} ${entry.ref} has no name`,
    ).toBeTruthy();
  }

  const labels = components.map((entry) => entry.label);
  for (const expected of [
    'Full Name',
    'Email Address',
    'Phone Number',
    'Service required',
    'Additional information (optional)',
    'Request a free Quote',
    'How it works steps',
  ]) {
    expect(labels, `${expected} is missing from snapshot`).toContain(expected);
  }

  const serviceResults = await agent.query({ within: 'Service required' });
  expect('error' in serviceResults).toBe(false);
  if (!('error' in serviceResults)) {
    const optionLabels =
      serviceResults[0]?.items?.map((item) => item.label) ?? [];
    expect(optionLabels).not.toContain('End of Tenancy Cleaning');
  }

  const fillResult = await agent.act({
    steps: [
      { ref: 'Full Name', action: 'setValue', args: ['Alice Smith'] },
      { ref: 'Email Address', action: 'setValue', args: ['alice@example.com'] },
      {
        ref: 'Service required',
        action: 'setValue',
        args: ['Regular Home Cleaning'],
      },
    ],
  });
  expect(fillResult.ok, fillResult.error?.message).toBe(true);
  expect(screen.getByLabelText<HTMLInputElement>('Full Name').value).toBe(
    'Alice Smith',
  );

  const refusedSubmit = await agent.act({
    steps: [{ ref: 'Request a free Quote', action: 'press' }],
  });
  expect(refusedSubmit.ok).toBe(false);
  expect(mockSubmitQuote).not.toHaveBeenCalled();
  expect(screen.queryByText('Quote Request Accepted')).toBeNull();

  approveQuote = true;
  const approvedSubmit = await agent.act({
    steps: [{ ref: 'Request a free Quote', action: 'press' }],
  });
  expect(approvedSubmit.ok, approvedSubmit.error?.message).toBe(true);
  expect(await screen.findByText('Quote Request Accepted')).toBeTruthy();
  expect(mockSubmitQuote).toHaveBeenCalledTimes(1);
});

test('keeps FAQ answers, canonical NAP, and valid JSON-LD aligned for AEO', () => {
  render(<App />);

  const faqAnswer = screen.getByText(
    /Simply fill in our quick quote form below or call us on 020 8144 7173/i,
  );
  const faqPanel = faqAnswer.closest('[data-slot="accordion-panel"]');
  expect(faqPanel).not.toBeNull();
  expect(faqPanel?.getAttribute('hidden')).toBe('until-found');

  const addresses = screen.getAllByText(
    /Cleaning Circle Suite 229 295 Chiswick High Road Chiswick,\s*W4 4HH UK/i,
  );
  expect(addresses).toHaveLength(2);
  expect(screen.getAllByText('020 8144 7173').length).toBeGreaterThanOrEqual(3);
  expect(screen.queryByText(/020 8059 3982/)).toBeNull();
  expect(screen.queryByText(/566 Chiswick High Road/i)).toBeNull();

  const doc = new DOMParser().parseFromString(indexHtml, 'text/html');
  expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
    'https://cleaning-circle.uk/',
  );
  expect(
    doc.querySelector('meta[name="description"]')?.getAttribute('content'),
  ).toContain('£16/hour');

  const ldJsonScript = doc.querySelector('script[type="application/ld+json"]');
  expect(ldJsonScript?.textContent).toBeTruthy();
  const structuredData = JSON.parse(ldJsonScript!.textContent!) as {
    '@graph': Array<Record<string, unknown>>;
  };
  const business = structuredData['@graph'].find(
    (item) => item['@type'] === 'LocalBusiness',
  );
  const faqPage = structuredData['@graph'].find(
    (item) => item['@type'] === 'FAQPage',
  );
  expect(business?.telephone).toBe('+44 20 8144 7173');
  expect(business?.url).toBe('https://cleaning-circle.uk/');
  const mainEntity = faqPage?.mainEntity;
  expect(Array.isArray(mainEntity)).toBe(true);
  expect(Array.isArray(mainEntity) ? mainEntity.length : 0).toBe(6);
});

test('server-renders semantic content and hydrates without recoverable errors', async () => {
  const html = renderServer();
  expect(html).toContain('A Cleaner Home.');
  expect(html).toContain('Simply fill in our quick quote form below or call us on 020 8144 7173.');
  expect(html).toContain('Richmond');
  expect(html).toContain('W4 4HH UK');

  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.appendChild(container);

  const recoverableErrors: unknown[] = [];
  let root: ReturnType<typeof hydrateRoot> | undefined;
  try {
    await act(async () => {
      root = hydrateRoot(
        container,
        <StrictMode>
          <App />
        </StrictMode>,
        {
          onRecoverableError: (error) => {
            recoverableErrors.push(error);
          },
        },
      );
    });
    expect(recoverableErrors).toEqual([]);
  } finally {
    await act(async () => {
      root?.unmount();
    });
    container.remove();
  }
});
