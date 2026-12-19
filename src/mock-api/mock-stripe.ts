/**
 * Offline stand-in for Stripe.js, used when `environment.mockPayments` is true.
 * It implements only what SecurePaymentComponent calls. No card data is sent.
 */
const DECLINED_CARD = '4000000000000002';

export function createMockStripe() {
  const input = document.createElement('input');

  return {
    elements: ({ clientSecret }: { clientSecret: string }) => ({
      clientSecret,
      create: () => ({
        mount: (container: HTMLElement) => {
          const label = document.createElement('label');
          label.textContent =
            'Test card (mock payment, ending 0002 is declined)';
          label.style.display = 'block';
          input.value = '4242 4242 4242 4242';
          input.setAttribute('aria-label', 'Test card number');
          input.style.cssText =
            'display:block;width:100%;box-sizing:border-box;padding:12px;margin:8px 0 16px;border:1px solid #ccc;border-radius:4px;font-size:16px';
          label.appendChild(input);
          container.replaceChildren(label);
        },
        addEventListener: () => undefined,
      }),
    }),
    confirmPayment: async ({ elements, confirmParams }: any) => {
      if (input.value.replace(/\s/g, '') === DECLINED_CARD) {
        return { error: { message: 'Your card was declined.' } };
      }
      // Stripe also finishes by redirecting to return_url with this parameter.
      const url = new URL(confirmParams.return_url);
      url.searchParams.set('payment_intent', elements.clientSecret);
      window.location.href = url.toString();
      return {};
    },
  };
}
