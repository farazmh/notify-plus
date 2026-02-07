
# 🚀 Notify Plus — Production-Grade Notification Microservice  
### **Email • SMS • Webhooks • Templates • Retry Queue • Dashboard**

Notify Plus is a robust, scalable, multi-channel **Notification Service** built for real-world systems.

Supports:

- 📧 Email (Mock, SMTP, SendGrid-ready)
- 📱 SMS (Mock, Twilio-ready)
- 🌐 Webhooks (HTTP POST)
- 🧩 Templating Engine
- 🔁 Retry Queue (exponential backoff)
- 📜 Logging System
- 🖥 Admin Dashboard UI
- 🔐 Internal Service Authentication (IAM Plus → Notify Plus)

Perfect for platforms, SaaS products, and microservice ecosystems.

---

# 🏆 Highlights

### ✔ Clean provider abstraction  
### ✔ Rich dashboard (logs / retries / test page)  
### ✔ Completely TypeScript  
### ✔ Full observability (logs + retries)  
### ✔ Integrates seamlessly with IAM Plus  
### ✔ Production-style notification workflows  

---

# 🏗 Architecture Diagram

```
IAM Plus → Notify Plus → Provider (Email/SMS/Webhook)
                      ↓
                 Logs + Retry Worker
```

---

# 📚 Features Overview

### 📧 Email Delivery
- Mock provider (local dev)
- SMTP-ready architecture
- Supports HTML templates

### 📱 SMS Delivery
- Mock provider
- Twilio ready
- Retry logic included

### 🌐 Webhook Delivery
- Generic HTTP POST
- JSON payloads
- Retry-enabled

### 🧩 Template System
- Simple HTML templates
- Dynamic data binding
- Welcome email template included

### 📜 Logging
- NotificationLog table
- Tracks provider / status / timestamp / errors

### 🔁 Retry Queue
- Stores failed notifications
- Background worker retries automatically
- Exponential backoff

### 🖥 Dashboard
```
/dashboard
  ├── Logs (latest 50)
  ├── Retry queue
  └── Test notification UI
```

---

# 📦 Project Structure

```
src/
  controllers/
  providers/
  routes/
  middleware/
  workers/
  templates/
  services/
  app.ts
prisma/
  schema.prisma
  prisma.config.ts
```

---

# 🚀 Getting Started

### Clone & Install
```bash
git clone https://github.com/farazmh/notify-plus
cd notify-plus
npm install
```

### Database Setup
Create:
```
notifydb
```

### Environment Variables
`.env`
```
DATABASE_URL="postgresql://postgres:password@localhost:5434/notifydb"
SERVICE_TOKEN="notify_internal_123"

EMAIL_PROVIDER="mock"
SMS_PROVIDER="mock"
PORT=4001
```

### Migrate
```bash
npx prisma migrate dev
```

### Run
```bash
npm run dev
```

Dashboard:
```
http://localhost:4001/dashboard
```

---

# 🔥 Endpoints

### Email Template
```
POST /notify/email/template
```

### Send SMS
```
POST /notify/sms
```

### Send Webhook
```
POST /notify/webhook
```

### Internal Secure Routes
```
/internal/notify/email
/internal/notify/sms
/internal/notify/webhook
```
Requires:
```
x-service-token: notify_internal_123
```

---

# 🤝 Used By: IAM Plus

IAM Plus triggers:

- 🎉 Welcome Email  
- 🔔 Login alerts (future)  
- 🔐 Security notifications  

Notify Plus acts as the **notification backbone**.

---

# ⭐ Author
Built by **Faraz Munavar Hussain**, Backend Engineer & Systems Architect.
