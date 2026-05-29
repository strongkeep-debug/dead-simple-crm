# Dead Simple CRM

A minimal CRM contact-list view with sortable columns, pagination, and a clean no-build frontend.

## Bounty scope

Shipyard bounty `bnt_6YVRvFJX`: **Build contacts list view**

Implemented:

- Contacts table with columns for name, email, company, and last updated.
- Clickable sortable column headers with ascending/descending state.
- Paginated contact rows with next/previous controls and range text.
- Minimal responsive design and an app thumbnail at `public/thumbnail.svg`.
- Unit coverage for sort and pagination behavior.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Verify

```bash
npm test
```
