import { afterEach, describe, expect, test, vi } from 'vitest';
import {
  type QuoteFields,
  submitQuote,
  validateQuoteFields,
} from './quoteSubmission';

const VALID_FORM: QuoteFields = {
  fullName: 'Jane Doe',
  email: 'jane@example.com',
  phone: '020 8144 7173',
  service: 'Regular Home Cleaning',
  notes: '2 bedrooms',
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  delete window.grecaptcha;
});

describe('validateQuoteFields', () => {
  test('accepts valid quote details', () => {
    expect(validateQuoteFields(VALID_FORM)).toBeNull();
  });

  test('rejects missing required details or malformed email', () => {
    expect(validateQuoteFields({ ...VALID_FORM, fullName: '   ' })).toMatch(
      /valid email address/,
    );
    expect(validateQuoteFields({ ...VALID_FORM, email: 'invalid@tld' })).toMatch(
      /valid email address/,
    );
    expect(validateQuoteFields({ ...VALID_FORM, service: '' })).toMatch(
      /cleaning service/,
    );
  });

  test('enforces maximum character limits', () => {
    expect(
      validateQuoteFields({ ...VALID_FORM, notes: 'x'.repeat(5001) }),
    ).toMatch(/5,000 characters/);
  });
});

describe('submitQuote', () => {
  test('fails clearly when reCAPTCHA key is unconfigured', async () => {
    vi.stubEnv('VITE_RECAPTCHA_SITE_KEY', '');
    await expect(submitQuote(VALID_FORM, 'sub-1')).rejects.toThrow(
      'The enquiry form is not ready yet. Please contact us using the details below.',
    );
  });

  test('submits quote payload with reCAPTCHA token and validates receipt', async () => {
    vi.stubEnv('VITE_RECAPTCHA_SITE_KEY', 'site-key-123');
    const execute = vi.fn().mockResolvedValue('recaptcha-token-abc');
    window.grecaptcha = {
      ready: (cb) => cb(),
      execute,
    };
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({ submissionId: 'sub-1', status: 'received' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    await expect(submitQuote(VALID_FORM, 'sub-1')).resolves.toBeUndefined();

    expect(execute).toHaveBeenCalledWith('site-key-123', {
      action: 'sister_quote',
    });
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0] ?? [];
    expect(url).toBe('/api/forms/sister/quote');
    expect(init?.method).toBe('POST');
    expect(JSON.parse(String(init?.body))).toEqual({
      ...VALID_FORM,
      submissionId: 'sub-1',
      recaptchaToken: 'recaptcha-token-abc',
    });
  });

  test('maps 400 and unconfirmed responses to helpful errors', async () => {
    vi.stubEnv('VITE_RECAPTCHA_SITE_KEY', 'site-key-123');
    window.grecaptcha = {
      ready: (cb) => cb(),
      execute: vi.fn().mockResolvedValue('tok'),
    };
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(null, { status: 400 }))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ submissionId: 'wrong-id', status: 'received' }),
          { status: 200 },
        ),
      );

    await expect(submitQuote(VALID_FORM, 'sub-2')).rejects.toThrow(
      'Please check your details and try again.',
    );
    await expect(submitQuote(VALID_FORM, 'sub-2')).rejects.toThrow(
      'We could not confirm receipt. Your details are still here; please try again.',
    );
  });
});
