# StockPulse

StockPulse helps inventory teams check stock levels, find products and review sales, purchases and expenses in one dashboard. It includes a browser application and a separate PostgreSQL-backed API.

## Features

- Review the five most recent summary records for sales, purchases and expenses, and see up to 15 products ranked by stock quantity.
- Search products by name, add products with price, rating and quantity, and browse inventory in a data grid.
- Filter category expenses by date and category, and browse the user directory.
- Switch themes and collapse the sidebar. These preferences persist in browser storage.

## Architecture

The Next.js 14 App Router renders React 18 pages in TypeScript. Tailwind CSS, Material UI Data Grid, Lucide and Recharts provide styling, tables, icons and charts. Redux Toolkit manages UI state with Redux Persist. RTK Query caches API responses and invalidates the product list after creation.

The browser calls a Node.js and Express API directly. TypeScript route handlers use Prisma to query PostgreSQL. Helmet sets response headers, Morgan logs requests and CORS allows cross-origin requests.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/dashboard` | Stock rankings and recent summaries |
| GET | `/products?search=...` | Product list with optional name filter |
| POST | `/products` | Create a product with a client-supplied ID |
| GET | `/users` | User names, IDs and email addresses |
| GET | `/expenses` | Expense records by category |

## Project structure

```text
client/
  public/             Local images
  src/app/            Pages, layout, shared components and Redux provider
  src/state/          UI reducer and RTK Query endpoints
server/
  src/index.ts        Express entry point
  src/routes/         HTTP methods and paths
  src/controllers/    Prisma queries and responses
  prisma/             Schema, migration, seed script and JSON fixtures
  assets/             Original image assets
  ecosystem.config.js PM2 development configuration
```

## Getting started

Use Node.js 22, npm 10 and a dedicated empty local PostgreSQL database. Open the folder containing both packages. Each package has its own npm lockfile. Run the following in PowerShell on first setup.

```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env.local
cd server
npm ci
cd ../client
npm ci
cd ..
```

### Environment variables

| File | Variable | Required | Purpose |
| --- | --- | --- | --- |
| server/.env | `DATABASE_URL` | Yes | Private PostgreSQL connection string for Prisma |
| server/.env | `PORT` | No | Express port, defaults to 3001 |
| client/.env.local | `NEXT_PUBLIC_API_BASE_URL` | Yes | Browser-visible API origin, normally `http://localhost:3001` |

Replace the connection placeholders with local credentials. Keep secrets out of public variables. Rebuild the client after changing the public origin. PM2 sets `NODE_ENV=development` in the supplied configuration.

### Database and development servers

Create the local database named in the connection string. Confirm the target before applying the included migration. In the first terminal, run

```powershell
cd server
npx prisma validate
npx prisma generate
npx prisma migrate deploy
npm run dev
```

In a second terminal, run

```powershell
cd client
npm run dev
```

Open [StockPulse](http://localhost:3000). An empty database has no summary history. **The server seed script attempts to delete existing records.** Use it only on a disposable database after reviewing foreign key order.

## Scripts and verification

| Directory | Command | Effect |
| --- | --- | --- |
| client | `npm run dev` | Start Next.js development server |
| client | `npm run lint` | Run Next.js ESLint checks |
| client | `npm run build` | Build the production client |
| client | `npm start` | Serve the built client |
| server | `npm run dev` | Build, watch TypeScript and restart with nodemon |
| server | `npm run build` | Clear dist and compile TypeScript |
| server | `npm start` | Rebuild and run the compiled API |
| server | `npm run seed` | Clear and load sample data |

Run `npx tsc --noEmit` in each package. There is no automated test suite. For a local smoke test, create two products, search for each and check the inventory grid. With sample data, check the expense filters and dashboard totals against the source records.

## Limitations

- On the Expenses page, only the first matching record per category contributes to the chart. The sales timeframe selector does not change the underlying data. Verify figures against the database before using them for decisions.
- The API has no authentication or authorization. Keep it on a private network. Review input validation, CORS and dependency advisories before deployment.
- Some dashboard statistics are fixed examples. Product images are illustrative. Settings use local demo data. The navbar search and notification controls are visual placeholders.
- Summary tables are queried separately. Product creation does not generate sales or expense history.
- The [EC2 notes](server/aws-ec2-instructions.md) describe development setup. No automated deployment is included.

## License and attribution

Based on [Ed Roh's inventory management project](https://github.com/ed-roh/inventory-management) and [accompanying tutorial](https://www.youtube.com/watch?v=ddKQ8sZo_v8). Original sidebar notice © 2024 Edstock.

The server package declares ISC. No repository-wide license file is included. Confirm redistribution rights for the code and assets before publishing.
