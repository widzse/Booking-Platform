# Passline

An event ticketing platform built with React, NestJS microservices and a PWA.
Organizers create and publish events, attendees buy tickets, and door staff scan
tickets at the entrance, even without a network.

Capstone project, Master's program, November 2026.

## Team

| Name | Role |
| ---- | ---- |
| TODO | Frontend & PWA lead |
| TODO | Domain lead (Catalog, Booking, Payments, Ticketing) |
| TODO | Platform lead (gateway, Identity, observability, CI) |

## Tech stack

- **Frontend:** React 19, TypeScript, Vite, Redux Toolkit with RTK Query, PWA with a service worker
- **Backend:** NestJS microservices, PostgreSQL, Redis, RabbitMQ or NATS JetStream
- **Operations:** Docker Compose, ELK (Elasticsearch, Logstash, Kibana), Prometheus, Grafana

## Architecture

The frontend talks only to the reverse proxy. The proxy forwards requests to the
API gateway, which calls six services:

| Service | Owns |
| ------- | ---- |
| Identity | Users, roles, tokens, 2FA |
| Catalog | Venues, events, ticket categories |
| Booking | Holds, orders, checkout saga |
| Payments | Payments, refunds |
| Ticketing | Signed QR tickets, check-ins |
| Notifications | Email, web push, in-app messages |

Each service has its own database. Services talk to each other through events only.

More details: `docs/architecture.md` (TODO) and the decisions in `docs/adr/` (TODO).

## Getting started

### Requirements

- Node.js (TODO: version)
- Docker and Docker Compose
- Git

### Run the project

```bash
git clone https://github.com/widzse/Booking-Platform.git
cd Booking-Platform
cp .env.example .env
docker compose --profile core up
```

To also start monitoring (ELK, Prometheus, Grafana):

```bash
docker compose --profile core --profile observability up
```

## Ports

| What | Port |
| ---- | ---- |
| Reverse proxy (only public port) | TODO |
| Mailpit (test inbox) | TODO |
| Grafana | TODO |
| Kibana | TODO |

## Demo accounts

| Role | Email | Password |
| ---- | ----- | -------- |
| Attendee | TODO | TODO |
| Organizer | TODO | TODO |
| Door staff | TODO | TODO |
| Admin | TODO | TODO |

## API documentation

Swagger is served by the gateway at `/api/docs`.

## Project structure

```
apps/        NestJS services
libs/        shared code
docs/        architecture document and ADRs
```

## Git workflow

- `main` holds working code. `dev` is where the team's work comes together.
- Work on short branches such as `feat/catalog-venues`.
- Open a pull request into `dev`. A teammate reviews it before merging.
- Merge `dev` into `main` at each checkpoint.
- Commit messages follow Conventional Commits, for example `feat: add venue entity`.

## Known limitations

- TODO

## License

TODO
