import { OrderInfo } from '../models/OrderInfo';

/** Made-up order details. The all-zero card number is fake on purpose; never use a real one. */
export const orderInfo = new OrderInfo(
  'Test User',
  'Testland',
  'Test City',
  '0000 0000 0000 0000',
  '12',
  '2030',
);
