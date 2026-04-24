# BFHL Tree Processor (Tidy Serverless)

A high-performance, minimal **Serverless** application for processing hierarchical tree structures.

## Project Structure

```
BajajProject/
├── api/
│   └── bfhl.js            ← Vercel Serverless Function (Production API)
├── lib/
│   └── treeProcessor.js   ← Core logic (7-step processing, zero dependencies)
├── frontend/              ← React + Vite + Tailwind (Square corner theme)
├── .env                   ← Your personal details (USER_ID, etc.)
├── package.json           ← Root config with unified dev scripts
├── server.js              ← Local API server (node server.js)
├── vercel.json            ← Vercel deployment configuration
└── README.md              ← This file
```

## 🚀 Getting Started

### 1. Configure Details
Open the `.env` file in the root and enter your details:
```env
USER_ID=yourname_ddmmyyyy
EMAIL_ID=your@email.com
COLLEGE_ROLL_NUMBER=21CS1001
```

### 2. Install & Run
Run this command in the root folder:
```bash
npm install && npm run dev
```
This will start both the **API (Port 3000)** and the **Frontend (Port 5173)** simultaneously.

## 🌐 API Reference

### `POST /api/bfhl`
**Payload:** `{ "data": ["A->B", "X->Y"] }`  
**Logic:** Validates edges, builds trees, detects cycles, and returns a structured hierarchy JSON.

