export const RMQ_URL = process.env.RMQ_URL ?? 'amqp://guest:guest@localhost:5672';

export const QUEUES = {
  identity: 'identity_queue',
  catalog: 'catalog_queue',
  booking: 'booking_queue',
  payments: 'payments_queue',
  ticketing: 'ticketing_queue',
  notifications: 'notifications_queue',
} as const;

export const PATTERNS = {
  identityPing: 'identity.ping',
  catalogPing: 'catalog.ping',
  bookingPing: 'booking.ping',
  paymentsPing: 'payments.ping',
  ticketingPing: 'ticketing.ping',
  notificationsPing: 'notifications.ping',
} as const;

export const SERVICES = [
  'identity', 'catalog', 'booking', 'payments', 'ticketing', 'notifications',
] as const;

export type ServiceName = (typeof SERVICES)[number];

export const EVENTS = {
  paymentSucceeded: 'payment.succeeded',
  orderConfirmed: 'order.confirmed',
  ticketIssued: 'ticket.issued',
} as const;

export const TEST_PAY = 'payments.testPay';