# Inventory Management (Personal Project)

A full‑stack inventory management app built to practice application development using JavaScript, Node.js, and Express. The UI focuses on speed and clarity for day‑to‑day inventory work, while the backend exposes clean REST endpoints that can scale as the product grows.

**Highlights (Customer UX)**
- Fast inventory edits with inline editing and one‑click quantity adjustments.
- Clear low‑stock visibility with badges and quick “buy more” links.
- Category organization with drag‑and‑drop ordering for faster scanning.
- Add and edit categories without leaving the page.
- Summary cards for at‑a‑glance insights (total items, low stock, total value).
- Built‑in inventory assistant (chat widget) for common queries and actions.

**Core Features**
- CRUD operations for inventory items.
- Quantity adjustment endpoint for stock changes.
- Category metadata and ordering.
- Low‑stock detection and status display.
- Chat endpoint that can read inventory data and trigger updates.

**Scalability and Architecture**
- Clean separation between frontend and backend with an API‑driven flow.
- Backend uses a modular REST design that can scale to new resources.
- In‑memory data store can be swapped for a database (PostgreSQL, MongoDB).
- Easy to add pagination, filtering, and role‑based access as datasets grow.
- Chat endpoint can be moved behind a service layer for NLP/AI workflows.
- Can be containerized and deployed behind a reverse proxy for production.

**Tech Stack**
- Frontend: React + Vite
- Backend: Node.js + Express
- HTTP: REST endpoints with JSON
