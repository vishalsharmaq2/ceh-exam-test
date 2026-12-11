# CEH CyberArena — Ethical Hacking MCQ Practice Platform

An interactive Ethical Hacking (CEH) MCQ quiz & exam simulator built from 18 CEH modules, featuring instant **Right / Wrong (Sahi / Galat)** answer verification, detailed explanations, module-wise progress tracking, timed exam mode, mistakes review, and bookmarks.

## Features
- **Instant Answer Verification**: Immediately tells you whether your chosen answer is right or wrong, highlights the correct option, and shows a clear explanation.
- **18 Ethical Hacking Modules**: Covers Scanning, Types of Scans, Enumeration, Vulnerability Analysis, System Hacking, Malware Threats, Sniffing, Social Engineering, DoS/DDoS, Session Hijacking, Web Servers, Web Apps, SQL Injection, Wireless Networks, IoT/OT, Cloud Computing, Cryptography, and IDS/Firewalls/Honeypots.
- **Multiple Study Modes**: Quick Practice, Timed CEH Mock Exam, Custom Quiz Builder, Mistakes Review Queue, Bookmarked Questions, and Searchable Question Bank.
- **Dark & Light Theme + Keyboard Shortcuts**: `1-4` or `A-D` to answer, `Enter` / `→` for next question, `B` to bookmark.

## Run Locally
```bash
npm start
```
Then open `http://localhost:3000` in your browser.

## Deploy on Render

### Option 1: Render Static Site (Recommended — Free & Fastest)
1. Push this project to a GitHub repository.
2. Go to [Render Dashboard](https://dashboard.render.com) → **New +** → **Static Site**.
3. Connect your GitHub repository.
4. Set:
   - **Build Command**: *(leave blank)*
   - **Publish Directory**: `.`
5. Click **Create Static Site**.

### Option 2: Render Web Service (Node.js)
1. Go to **New +** → **Web Service** and connect your repository.
2. Set:
   - **Runtime**: `Node`
   - **Build Command**: *(leave blank)*
   - **Start Command**: `npm start`
3. Click **Create Web Service**.
