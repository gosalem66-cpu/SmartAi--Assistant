# SmartAi - Final (Arabic UI)

Project: SmartAi
Colors: أزرق وذهبي

## Structure
- client/: React + Vite (App with Home + Chat)
- server/: Express proxy to OpenAI

## Quick start
1. Backend:
cd server
npm install
# create .env from .env.example and add your key
node index.js

2. Frontend:
cd client
npm install
npm run start

3. Make sure frontend requests /api to http://localhost:3001 (if using Vite dev server, configure proxy or use full URL in fetch)

Enjoy SmartAi!
