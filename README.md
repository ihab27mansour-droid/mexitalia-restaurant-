# MEXITALIA restaurant system — starter prototype

This is the first front-end prototype for MEXITALIA.

## Included
- Responsive restaurant landing page and sample menu.
- Category filters and cart.
- Table-aware QR URL support, e.g. `/?table=12`.
- Checkout is configured as **pay at cashier**.
- Demo orders are stored in the browser's local storage only.

## Important prototype limitation
This is not yet a live ordering system. Orders are NOT transmitted to restaurant staff, there is no shared database, no staff/admin login, no printer integration, and no live QR generation yet. Those are the next implementation phases after the database and deployment accounts are configured.

## Run locally
1. Install Node.js 20 or later.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000/?table=1`.

Prices and sample menu entries are placeholders and must be replaced with the approved MEXITALIA menu and prices before launch.
