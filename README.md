## TravelVista — Travel & Tourism Management System (Frontend Only)

This is a **pure frontend** (no backend) multi-page website built using **HTML, CSS, and vanilla JavaScript**.

### Pages

- `index.html` — Home (hero slider, search, featured destinations)
- `about.html` — About (company, mission/vision, team)
- `destinations.html` — Destinations (grid + search/filter + details modal)
- `packages.html` — Packages (cards rendered from shared data)
- `booking.html` — Booking (validated form + confirmation modal + local recent history)
- `contact.html` — Contact (form + dummy address + map embed)

### How to Run

- **Option 1 (quick):** Double-click `index.html` to open in a browser.
- **Option 2 (recommended):** Use a local server (so navigation behaves consistently):

```bash
# If you have Node.js installed:
npx http-server . -p 5500
```

Then open `http://localhost:5500/`.

- **Option 3 (easy in Cursor/VS Code):** Install the **Live Server** extension and click “Go Live”.

### Notes

- Images are **Unsplash placeholders**.
- Bookings are **dummy** (no payment, no server). Recent bookings are optionally stored in `localStorage`.

