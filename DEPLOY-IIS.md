# Deploy The Battlefield (Next.js) to IIS

This app runs as a **Node.js** process. IIS sits in front and **reverse-proxies** to Node (recommended on Windows Server).

## Prerequisites (IIS server)

1. **IIS** with **URL Rewrite** and **Application Request Routing (ARR)**.
2. In ARR server settings: enable **Enable proxy**.
3. **Node.js LTS** (same major version you use to build, e.g. 20.x or 22.x) installed on the server.
4. Build the site on a dev machine (or CI) and copy the **`iis-publish`** folder to the server.

## Build the deployment package

From the `web` folder:

```powershell
npm ci
npm run build:iis
```

This creates **`web/iis-publish/`** with everything needed: `server.js`, dependencies, `.next/static`, `public`, and `web.config`.

Copy **`iis-publish`** to the server, e.g. `C:\inetpub\the-battlefield\`.

## Run Node (port 3000)

The included **`web.config`** forwards all requests to `http://127.0.0.1:3000`. Keep a Node process listening there.

Example — PowerShell (manual test):

```powershell
cd C:\inetpub\the-battlefield
$env:NODE_ENV = "production"
$env:PORT = "3000"
$env:HOSTNAME = "127.0.0.1"
node server.js
```

For production, run Node as a **Windows Service** (e.g. [NSSM](https://nssm.cc/), PM2 with `pm2-windows-service`, or Task Scheduler at startup) with the same environment variables and working directory set to the `iis-publish` folder.

## Configure the IIS site

1. Create a site (or app) whose **physical path** is the `iis-publish` folder (the folder that contains `web.config` and `server.js`).
2. Ensure **`web.config`** from this repo is in that folder (the packaging script copies it).
3. Bind HTTPS in IIS as usual (certificate on the IIS binding; Node stays HTTP on localhost).

If you change the Node port, update the URL in **`web.config`** (`http://127.0.0.1:3000/...`) to match.

## Troubleshooting

- **502 / connection refused**: Node is not running or not on port 3000.
- **Missing styles / 404 on `/_next/static`**: Re-run `npm run build:iis` so `.next/static` is copied into `iis-publish/.next/static`.
- **Reverse proxy not applied**: Confirm URL Rewrite + ARR are installed and proxy is enabled.

## Optional: public URL

Set **`NEXT_PUBLIC_*`** env vars at **build time** if you add any. For `metadataBase`, set production hostname in `app/layout.tsx` or use env if you wire it later.
