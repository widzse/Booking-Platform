export const RMQ_URL = process.env.RMQ_URL ?? 'amqp://guest:guest@localhost:5672';

export const QUEUES = { identity: 'identity_queue' } as const;

export const PATTERNS = { identityPing: 'identity.ping' } as const;