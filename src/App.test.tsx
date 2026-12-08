import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { beforeEach, expect, test, vi } from 'vitest';
import { App } from './App';
import { submitQuote } from './lib/quoteSubmission';

vi.mock('./components/ServiceAreasMap', () => ({
  ServiceAreasMap: ({
    activeAreaId,
    onResetView,
  }: {
    activeAreaId: string | null;
    onResetView: () => void;
  }) => (
    <div data-testid="service-areas-map" data-active-area={activeAreaId ?? 'none'}>
      {activeAreaId && (
        <button type="button" onClick={onResetView}>
          All areas
        </button>
      )}
    </div>
  ),
}));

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

  const regularTrigger = screen.getByRole('button', {
    name: /What is typically included for Regular Home Cleaning/i,
  });
  expect(regularTrigger.getAttribute('aria-expanded')).toBe('true');

  const tenancyTrigger = screen.getByRole('button', {
    name: /What is typically included for End of Tenancy Cleaning/i,
  });
  expect(tenancyTrigger.getAttribute('aria-expanded')).toBe('false');
  tenancyTrigger.focus();
  await user.keyboard('{Enter}');
  expect(tenancyTrigger.getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByText('Deep kitchen & appliance clean')).toBeTruthy();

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

  const staticTab = screen.getByRole('tab', { name: 'Static Image' });
  const interactiveTab = screen.getByRole('tab', { name: 'Live Interactive Map' });
  expect(staticTab.getAttribute('aria-selected')).toBe('true');
  expect(interactiveTab.getAttribute('aria-selected')).toBe('false');

  const richmondButton = screen.getByRole('button', { name: 'Richmond' });
  await user.click(richmondButton);
  expect(richmondButton.getAttribute('aria-pressed')).toBe('true');
  expect(interactiveTab.getAttribute('aria-selected')).toBe('true');
  const mapEl = await screen.findByTestId('service-areas-map');
  expect(mapEl.getAttribute('data-active-area')).toBe('richmond');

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
  expect(
    screen.getByRole('region', { name: 'Customer testimonials' }),
  ).toBeTruthy();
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
    'London service areas',
    'Map view',
  ]) {
    expect(labels, `${expected} is missing from snapshot`).toContain(expected);
  }

  const serviceResults = await agent.query({ within: 'Service required' });
  expect('error' in serviceResults).toBe(false);
  if (!('error' in serviceResults)) {
    const optionLabels =
      serviceResults[0]?.items?.map((item) => item.label) ?? [];
    expect(optionLabels).toContain('End of Tenancy Cleaning');
  }

  const fillResult = await agent.act({
    steps: [
      { ref: 'Full Name', action: 'setValue', args: ['Alice Smith'] },
      { ref: 'Email Address', action: 'setValue', args: ['alice@example.com'] },
      {
        ref: 'Service required',
        action: 'setValue',
        args: ['End of Tenancy Cleaning'],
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
