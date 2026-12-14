# AI Marketing Automation Hub (MERN + n8n + Ollama)

AI writes marketing content, scores and follows up leads, and sends a weekly report.
A human approves everything important.

## Architecture

```
React dashboard  <-->  Express API  <-->  MongoDB  <-->  n8n workflows  <-->  Ollama (local AI)
   (client/)           (server/)                        (n8n-workflows/)
```

- **Content maker:** dashboard form -> API -> n8n webhook -> Ollama writes JSON -> guardrail check -> saved as a draft -> person approves in the dashboard.
- **Lead handler:** form or chatbot -> n8n webhook -> Ollama scores hot/warm/cold -> saved -> hot alert + follow-ups after now, 2 days, 5 days. "Mark replied" in the dashboard stops them.
- **Weekly report:** n8n schedule (Monday 9:00) -> counts in code -> Ollama explains -> saved and emailed.

## Folder structure

```
ai-marketing-automation-hub/
├── client/                React (Vite) dashboard
│   └── src/ api/ components/ hooks/ pages/ utils/
├── server/                Express + Mongoose API
│   ├── config/ models/ controllers/ routes/ middleware/
│   └── server.js
└── n8n-workflows/         exported workflow JSON files
```

## Run it

1. Start MongoDB (local, or Docker: `docker run -d -p 27017:27017 --name mongo mongo`).
2. Start Ollama and n8n, import/build the 3 workflows, and **activate** them.
3. Backend:
   ```
   cd server
   cp .env.example .env     # then edit the values
   npm install
   npm run dev
   ```
4. Frontend:
   ```
   cd client
   cp .env.example .env
   npm install
   npm run dev
   ```
5. Open http://localhost:5173

## API

| Method | Route | What it does |
|---|---|---|
| POST | /api/campaigns/brief | Sends a brief to n8n |
| GET | /api/campaigns?status= | Lists drafts |
| PATCH | /api/campaigns/:campaignId/status | Approve or reject |
| POST | /api/leads | Sends a lead to n8n |
| GET | /api/leads?score= | Lists leads |
| PATCH | /api/leads/:leadId/replied | Stops follow-ups |
| GET | /api/reports | Lists weekly reports |
| GET | /api/stats | Dashboard numbers |

## n8n settings that must match this app

- Database `marketing_hub`, collections `campaigns`, `leads`, `reports`.
- `campaignId` and `leadId` must be **strings**: use `{{ String($now.toMillis()) }}`.
- `createdAt` is an ISO string (`new Date().toISOString()`).
- In the Follow-up chain, the "Check Reply" Mongo Find reads the `replied` field that the dashboard sets.
- The report insert should save `weekStart`, `stats` and `summary` (`{{ $json.text }}`).

## Screenshots

### Dashboard overview
![Overview](screenshots/overview.jpeg)

### AI-written drafts waiting for approval
![Drafts](screenshots/drafts.jpeg)

### Leads scored hot, warm and cold by AI
![Leads](screenshots/leads.jpeg)

### Weekly report
![Weekly report](screenshots/weekly-report.jpeg)

### n8n workflow 1: Content Maker
![Content Maker workflow](screenshots/workflow-content-maker.jpeg)

### n8n workflow 2: Lead Handler
![Lead Handler workflow](screenshots/workflow-lead-handler.jpeg)

### n8n workflow 3: Weekly Report
![Weekly Report workflow](screenshots/workflow-weekly-report.jpeg)
