# Versatile AI — Agency Website

Modern, dark-themed AI agency website built with Next.js 15, Tailwind CSS 4, and TypeScript. Features AI chat integration, GoHighLevel CRM sync, and external agent API.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **AI:** Vercel AI SDK + OpenAI
- **CRM:** GoHighLevel API v2
- **Validation:** Zod
- **Deployment:** Hostinger VPS (Node.js + PM2 + Nginx)

## Getting Started

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your API keys
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, stats, services, features, testimonials, CTA |
| `/services` | Detailed services with process and inclusions |
| `/about` | Company story, mission, vision, values |
| `/blog` | Blog listing |
| `/contact` | Contact form with GHL lead sync |

## API Endpoints

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/chat` | POST | None | AI chatbot |
| `/api/leads` | POST | None | Lead capture |
| `/api/ghl/contacts` | GET/POST | API Key | GHL contacts |
| `/api/ghl/opportunities` | POST | API Key | GHL pipeline |
| `/api/webhooks/ghl` | POST | HMAC | GHL webhooks |
| `/api/agents` | GET/POST | API Key | External AI agent API |

## Deployment (Hostinger VPS)

```bash
git clone <your-repo> /var/www/versatile-ai
cd /var/www/versatile-ai
npm install
npm run build
pm2 start npm --name "versatile-ai" -- start
pm2 save && pm2 startup
```

Configure Nginx to reverse proxy port 3000.


---

**Built by [Unmesh Gohel](https://www.linkedin.com/in/unmesh-gohel-496044a0), founder of [Versatile AI](https://www.versatileaisolutions.com).**
I build AI automation systems for growing businesses. Want something like this for your team? [Book a call](https://www.versatileaisolutions.com).
