# Notify Plus — Multi-Channel Notification Service (Node.js + Prisma + PostgreSQL)

Notify Plus is a production-grade **Notification Microservice** supporting:

- 📧 Email (mock, smtp, sendgrid-ready)
- 📱 SMS (mock, twilio-ready)
- 🌐 Webhooks (HTTP POST)
- 🧩 Templates
- 🔁 Retry queue (exponential backoff)
- 📜 Logs
- 🖥 Dashboard UI
- 🔐 Internal service auth (IAM → Notify)

---

# 🏷 Badges

![Node](https://img.shields.io/badge/Node.js-22+-green)
![Prisma](https://img.shields.io/badge/Prisma-7-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue)
![Status](https://img.shields.io/badge/Status-Active-brightgreen)

---

# 🏗 Architecture Overview

Notify Plus delivers:
- Email / SMS / Webhook notifications  
- Unified provider interface  
- Logging & retry  
- Templating  
- Dashboard  

---

# 🚀 Getting Started

Clone & install:
```bash
git clone https://github.com/farazmh/notify-plus
cd notify-plus
npm install
```

Create `.env`, run migrations:
```bash
npx prisma migrate dev
npm run dev
```

Dashboard:
```
http://localhost:4001/dashboard
```

---

# ⭐ Credits

Built by **Faraz Munavar Hussain**.
