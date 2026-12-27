import { ContactMessage } from '../models/ContactMessage';

/** Made-up contact details. The example.com domain is reserved, so the address reaches nobody. */
export const contactMessage = new ContactMessage(
  'test.user@example.com',
  'Test User',
  'This is an automated test message.',
);
