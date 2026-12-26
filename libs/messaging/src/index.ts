import { ClientsModule, RmqOptions, Transport } from '@nestjs/microservices';
import { RMQ_URL } from '@passline/contracts';
import { randomUUID } from 'node:crypto';

const EXCHANGE = 'passline.events';
export const EVENT_BUS = 'EVENT_BUS';


export const listenerOptions = (queue: string): RmqOptions => ({
  transport: Transport.RMQ,
  options: {
    urls: [RMQ_URL], queue, queueOptions: { durable: true },
    exchange: EXCHANGE, exchangeType: 'topic', wildcards: true,
  },
});


export const EventBusModule = ClientsModule.register([{
  name: EVENT_BUS,
  transport: Transport.RMQ,
  options: { urls: [RMQ_URL], exchange: EXCHANGE, exchangeType: 'topic', wildcards: true },
}]);

export interface DomainEvent<T = unknown> {
  eventId: string; type: string; version: number; occurredAt: string;
  producer: string; correlationId: string; causationId: string | null; payload: T;
}

export function createEvent<T>(type: string, producer: string, payload: T, parent?: DomainEvent): DomainEvent<T> {
  return {
    eventId: randomUUID(), type, version: 1, occurredAt: new Date().toISOString(), producer,
    correlationId: parent?.correlationId ?? randomUUID(),
    causationId: parent?.eventId ?? null,
    payload,
  };
}