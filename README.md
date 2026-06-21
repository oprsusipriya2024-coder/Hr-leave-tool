<<<<<<< HEAD
<<<<<<< HEAD
# hr_leave_tool
=======
# LeaveTrack — HR Employee Leave Management Tool

A simple internal React app for HR teams to manage employee leave requests.

## Features

- **Apply leave form** — employees pick their name, leave type, date range, and reason. Day count calculates automatically.
- **Leave status tracking** — every request starts as `Pending`; HR can `Approve` or `Reject` it from the dashboard.
- **Filter by employee** — narrow the dashboard down to one person's requests.
- **Filter by status** — view only Approved / Pending / Rejected requests.
- **Leave history display** — a full sortable table of every request ever submitted, with summary count cards at the top.

## Tech stack

- React 18
- Vite (dev server + build tool)
- Plain CSS variables for theming (no UI framework dependency)

All data is stored in React state in memory — there is no backend yet. Refreshing the page resets the data back to the seed data in `src/data.js`. See "Next steps" below for hooking up real persistence.

## Project structure

```
hr-leave-tool/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx                # Top-level app, holds leave request state
│   ├── index.css              # Design tokens + global styles
│   ├── data.js                # Sample employees + seed leave requests
│   └── components/
│       ├── Header.jsx         # Top nav (Apply / Dashboard tabs)
│       ├── ApplyLeaveForm.jsx # Leave request form
│       ├── Dashboard.jsx      # Summary cards, filters, history table
│       └── StatusPill.jsx     # Approved/Pending/Rejected badge
```

## Getting started

You'll need [Node.js](https://nodejs.org/) (v18 or later) installed.

```bash
# 1. Move into the project folder
cd hr-leave-tool

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open the URL shown in your terminal (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
```

This outputs static files to a `dist/` folder you can deploy anywhere (Netlify, Vercel, an internal server, etc).

## Customizing employees

Edit `src/data.js` and update the `employees` array:

```js
export const employees = [
  { id: 'EMP001', name: 'Your Name', department: 'Your Dept' },
  // ...add more
];
```

## Next steps (suggested, not included)

This version keeps everything in memory so it's easy to run and explore. To make it production-ready for a real HR team, you'd want to:

1. **Add a backend** — e.g. a small Node/Express API or Firebase/Supabase — so requests persist and survive a page reload.
2. **Add authentication** — so employees only see/submit their own requests, and only HR/admin roles can approve or reject.
3. **Add email notifications** — notify the employee when their request is approved/rejected.
4. **Add leave balance tracking** — deduct approved days from each employee's annual allowance.
5. **Export to CSV/Excel** — let HR download the leave history table for record keeping.

Happy to help build any of these next — just ask.
>>>>>>> 7e8e4d0 (first commit)
=======
# hr-leave-tool
>>>>>>> 286273de4f00ba52733ee01badab015f248c9bee
