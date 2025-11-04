Andhra Explorer (MERN)

Setup
- Server: copy `server/env.example` to `server/.env` and fill values
- Seed: `cd server && npm run seed`
- Run: `cd server && npm run dev` and `cd client && npm start`

Notes
- Client uses CRA with proxy to `http://localhost:5000`
- API base: `/api` (override with `REACT_APP_API_URL`)

