# StockPulse on EC2

Use a private development instance with Node.js, npm and PM2 installed for an unprivileged user. Restrict inbound traffic to trusted clients. The API binds to all interfaces and has no authentication.

Follow the [database and environment setup](../README.md#getting-started) for a dedicated development database. From the repository root, run

```sh
cd server
npm ci
npx prisma generate
pm2 start ecosystem.config.js
pm2 status
pm2 logs stockpulse
```

The included PM2 configuration runs the development watcher. Stop it with `pm2 stop stockpulse`. Configure the browser client separately with an API origin reachable from the browser.
