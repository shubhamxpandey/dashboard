# BM2KGLOBAL Enterprise Pvt Ltd

The operations dashboard shows 12 sample issues across four stores. Managers can filter by store, category, priority or status. Select an issue to see its details, change its status or add a short management note.

## Run locally

Use Node.js 22.23.3. From the project root, start the backend and frontend in separate terminals.

**Backend**
```bash
cd backend
npm i
npm run dev
```

**Frontend**
```bash
cd frontend
npm i
npm run dev
```

Open [the dashboard](http://localhost:3001). The API runs on port 3002 and stores the records in `backend/data/operations.json`. Open this file in VS Code to inspect issues and notes.

## Tools and design decisions

The frontend uses React, Vite, JavaScript, CSS and Lucide icons. The backend uses Node.js, Express and the lowdb JSON document adapter. The repository also includes Docker Compose and Nginx configuration.

Summary counts stay visible above the issue register. Filters narrow the register while the counts cover all stores. Opening an issue in a side panel keeps the manager’s filters in place. Each issue contains its timestamped notes. One API process serializes updates and saves them to disk before confirming a change.

## Assumptions

Managers share one workspace with fictional records. Open issues include New and In Progress. High priority includes every issue marked High. Follow-up counts open issues flagged in the sample data.

## With more time

Add manager sign-in and record who changed a status or wrote a note.

## AI and templates

OpenAI ChatGPT is used to implement, test and document the application.