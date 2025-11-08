#  Multilingual Text-to-Speech (Hindi + English)

This project is a simple web app that lets you **type any sentence — in Hindi, English, or a mix of both — and hear it spoken aloud** using an open-source AI voice model deployed on **Cloudflare Workers AI**.

---

##  Features
-  Converts text into realistic speech instantly  
-  Detects Hindi, English, or mixed input automatically  
-  100% serverless — powered by Cloudflare Workers  
-  Built with React for a clean, modern frontend  

---

##  Setup Guide

###  Backend (Cloudflare Worker)
1. Install Wrangler  
   ```bash
   npm install -g wrangler
````

2. Initialize and deploy your worker

   ```bash
   wrangler init text2speech-worker
   npx wrangler deploy
   ```
3. Add your AI binding inside `wrangler.jsonc`

   ```jsonc
   {
     "name": "text2speech-worker",
     "main": "src/index.js",
     "compatibility_date": "2025-11-08",
     "ai": {
       "binding": "AI"
     }
   }
   ```
4. Copy your worker URL (example):
   `https://text2speech-worker.yourname.workers.dev`

---

###  Frontend (React)

1. Create a new Vite React app

   ```bash
   npm create vite@latest frontend --template react
   cd frontend && npm install
   ```
2. Replace default files with the provided:

   * `App.jsx`
   * `App.css`
3. Update your **Worker URL** in `App.jsx`:

   ```js
   const WORKER_URL = "https://text2speech-worker.yourname.workers.dev";
   ```
4. Start the dev server

   ```bash
   npm run dev
   ```
5. Visit [http://localhost:5173](http://localhost:5173)

---

##  Example

Input:

```
Hello sab log, kaise ho aap?
```

Output:
The app will speak this sentence naturally — combining Hindi and English words seamlessly 🎙️

---

##  Tech Stack

* **Frontend:** React (Vite)
* **Backend:** Cloudflare Worker
* **AI Model:** `@cf/myshell-ai/melotts`
* **Hosting:** Cloudflare Workers AI

---

##  Summary

A lightweight, multilingual Text-to-Speech app that uses open-source AI to bring text to life.
It’s fast, serverless, and understands how we actually speak — blending Hindi and English naturally.

> “Simple idea. Clean code. Human-friendly voice output.”

```
```
