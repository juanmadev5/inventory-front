# inventory-front

Web app for [`inventory-api`](https://github.com/juanmadev5/inventory-system-api):
catalog, stock across warehouses, purchasing, sales, cycle counts, reporting and
administration for a single organisation. The interface is in Spanish.

![The home screen: what is waiting for someone right now](docs/screenshots/dashboard.png)

## Features

| Area | What you can do |
|---|---|
| **Home** | What is waiting for someone: products under their reorder point, sales orders to ship, purchase orders to receive, open cycle counts. |
| **Catalog** | Categories (optionally nested under a parent), products with SKU and unit of measure, warehouses. Products can be imported and exported as CSV. |
| **Stock** | On-hand, reserved and available quantity per product and warehouse; the movement ledger; transfers between warehouses; manual adjustments (admins only). |
| **Low-stock alerts** | Reorder thresholds per product and warehouse, and the list of active alerts with the suggested reorder quantity. |
| **Purchasing** | Suppliers and purchase orders: draft, place, receive line by line (partial receipts included), cancel. |
| **Sales** | Customers and sales orders: draft, confirm (reserves stock), ship line by line, cancel. |
| **Cycle counts** | Count a whole warehouse or a selection of products, enter the counted quantities and approve to post the differences. |
| **Reporting** | Inventory valuation, stock movement summary and stock aging. |
| **Administration** | Users and roles, the audit trail, and webhook subscriptions (the signing secret is shown once). |

Each screen only offers the actions the signed-in user's role allows:

| Role | Can |
|---|---|
| `STAFF` | See everything operational; receive purchase orders, ship sales orders, transfer stock, run cycle counts. |
| `MANAGER` | All of the above, plus edit the catalog, suppliers and customers, manage purchase and sales orders, reorder thresholds, approve counts and see reports. |
| `ADMIN` | All of the above, plus stock adjustments, users, the audit trail and webhooks. |

The API enforces the same rules - see its
[roles and permissions spec](https://github.com/juanmadev5/inventory-system-api/blob/main/docs/specs/06-roles-and-permissions/requirements.md).

<table>
  <tr>
    <td><img src="docs/screenshots/stock-levels.png" alt="Stock levels across warehouses"></td>
    <td><img src="docs/screenshots/dark-mode.png" alt="The same screen in dark mode"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/products.png" alt="Product catalog with CSV import and export"></td>
    <td><img src="docs/screenshots/sales-order-detail.png" alt="A shipped sales order"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/stock-alerts.png" alt="Active low-stock alerts"></td>
    <td><img src="docs/screenshots/reporting.png" alt="Inventory valuation report"></td>
  </tr>
</table>

Light and dark mode follow the system setting until you pick one with the switch next to
the brand. The layout adapts to phones: the sidebar collapses behind a **Menú** button and
wide tables scroll horizontally.

<p align="center"><img src="docs/screenshots/mobile.png" alt="Stock levels on a phone" width="300"></p>

## How sign-in works

Email and password against `POST /api/v1/auth/login`. The short-lived access token is
kept **in memory only**; the session survives reloads through the API's `HttpOnly`
refresh token cookie, and an expired access token is renewed transparently (once, shared
by every request in flight) before the request is replayed. Details in
[docs/auth.md](docs/auth.md).

## Stack

- React 19 + TypeScript, built with Vite
- Tailwind CSS v4 with semantic color tokens ([styling](docs/conventions/styling.md))
- React Router v7 (data mode), Zustand, Axios
- React Hook Form + Zod for forms
- Vitest, React Testing Library and MSW for tests

## Getting started

**Prerequisites:** Node.js 20.19+ (or 22.12+), [pnpm](https://pnpm.io) (never npm or
yarn), and a running `inventory-api`.

1. Start the API as its [README](https://github.com/juanmadev5/inventory-system-api#getting-started)
   describes, with this app's origin allowed for CORS in its `.env`:
   ```sh
   CORS_ALLOWED_ORIGINS=http://localhost:5173
   ```
2. Install and configure:
   ```sh
   pnpm install
   cp .env.example .env   # VITE_API_BASE_URL defaults to http://localhost:8081
   ```
3. Run it:
   ```sh
   pnpm dev
   ```
4. Open <http://localhost:5173> and sign in with the API's bootstrap admin
   (`APP_ADMIN_EMAIL` / `APP_ADMIN_PASSWORD` from the API's `.env`). Create everyone else
   from **Usuarios**.

## Commands

| Command | Purpose |
|---|---|
| `pnpm dev` | Start the Vite dev server on port 5173 |
| `pnpm build` | Type-check (`tsc -b`) and build for production into `dist/` |
| `pnpm preview` | Serve the production build locally |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run the test suite once |

## Project structure

```
src/
  app/          router wiring
  shared/       API client, auth store, layout, shared components, config, utils
  features/     one folder per domain area (products, sales-orders, webhooks, ...),
                each with its own components/, hooks/, services/ and types/
docs/           conventions, the auth design and screenshots
public/
```

The layout and its dependency rules are explained in
[docs/conventions/architecture.md](docs/conventions/architecture.md).

## Contributing

Read [CLAUDE.md](CLAUDE.md) first: it lists the conventions in the order to read them
(engineering, architecture, styling, API consumption, error handling, testing, git).
Work branches off `dev` and comes back through a pull request.
