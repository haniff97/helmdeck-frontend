# HelmDeck

A GitOps deployment manager built on a hybrid cloud architecture.

## What it does

Push to any registered GitHub repo → HelmDeck automatically deploys it to K3s via Helm → notifies you on Telegram → records history in the dashboard.
## Architecture

| Layer | Technology | Location |
|---|---|---|
| Public entry point | Nginx reverse proxy | GCP e2-micro (free tier) |
| Private tunnel | Tailscale VPN | GCP ↔ Homelab |
| API server | NestJS + TypeScript | Orange Pi 4 Pro (homelab) |
| Job queue | BullMQ + Redis | Orange Pi 4 Pro |
| Deploy engine | Helm 3 + K3s | Orange Pi 4 Pro |
| Database | Prisma + PostgreSQL | Orange Pi NVMe |
| Dashboard | React + TypeScript + Vite | Orange Pi 4 Pro |
| Notifications | Telegram Bot API | Cloud |

## Stack

- **Backend:** NestJS, Prisma ORM, BullMQ, PostgreSQL, Redis
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Socket.io
- **Infrastructure:** K3s, Helm 3, Docker, GCP, Tailscale
- **CI/CD:** GitHub Webhooks, HMAC-SHA256 signature verification

## Features

- Register any GitHub repo as a monitored app
- Automatic Helm deployment on every push to main
- Automatic rollback via `--atomic` flag on failure
- Real-time dashboard updates via WebSocket
- Telegram push notifications on success/failure
- Full deployment history with logs
- Hybrid cloud — data stays on-premise, public traffic via GCP

## Project Structure
## Setup

### Prerequisites
- K3s cluster
- Tailscale account
- GCP VM (e2-micro, free tier)
- Telegram bot token

### Environment variables
```env
DATABASE_URL=postgresql://helmdeck:helmdeck@postgres:5432/helmdeck
REDIS_HOST=redis
REDIS_PORT=6379
GITHUB_WEBHOOK_SECRET=your_secret
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id
PORT=3100
```

### Run
```bash
docker compose up -d
```

### Register an app
```bash
curl -X POST http://localhost:3100/apps \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my-app",
    "repo": "username/repo",
    "branch": "main",
    "helmChart": "./helm",
    "namespace": "default"
  }'
```

## Author

Haniff — [@haniff97](https://github.com/haniff97)

Homelab: Orange Pi 4 Pro (ARM64, 8GB RAM, 1TB NVMe)
