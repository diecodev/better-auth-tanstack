import type { CheckoutOptions } from '@polar-sh/better-auth';

export const EMAIL_MAX_LENGTH = 100;
export const SIGNER_NAME_MAX_LENGTH = 80;
export const DOCUMENT_TITLE_MAX_LENGTH = 100;

export const LS_LAST_USED_PROVIDER = 'lastUsedProvider';
export const CURRENT_ORG_COOKIE_NAME = 'scope';

export const plans = [
  {
    productId: '9b24a0df-e384-44fe-a5ae-1a021eca0ab7',
    slug: 'life_time', // Custom slug for easy reference in Checkout URL, e.g. /checkout/life_time
  },
  {
    productId: '9b24a0df-e384-44fe-a5ae-1a021eca0ab7',
    slug: 'starter', // Custom slug for easy reference in Checkout URL, e.g. /checkout/starter
  },
  {
    productId: '135fd213-fa74-4b91-8cdb-5b3b208e613d',
    slug: 'starter_annual', // Custom slug for easy reference in Checkout URL, e.g. /checkout/starter_annual
  },
] as const;

// 'add-on_ai': {
//   productId: '4791ff19-9592-41f2-9fc9-ca67a000ccdf',
//   slug: 'add-on_ai', // Custom slug for easy reference in Checkout URL, e.g. /checkout/add-on_ai
// },
// 'add-on_ai_annual': {
//   productId: '1341c4c7-cc33-4181-986e-e2861bf107ba',
//   slug: 'add-on_ai_annual', // Custom slug for easy reference in Checkout URL, e.g. /checkout/add-on_ai_annual
// },

export const POLAR_PRODUCTS: CheckoutOptions['products'] = [...plans] as const;
