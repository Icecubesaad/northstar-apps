# Independent verification

1. Run `npm ci`, `npm test`, and `npm run build`.
2. Start the Vite dev server and visit home, gallery, `/photo/quiet-ridge`, and About. Search by location and filter categories. Create a portfolio photo, edit it, delete it, then reload and confirm local-storage persistence.
3. Build with `docker build -t pixelport .` and start on port 80. Confirm `GET /health` returns `ok`, `/photo/quiet-ridge` returns the SPA shell, and `/photos/coast.svg` serves local artwork.
4. Exercise create/read/update/delete with the browser UI; the Docker build runs the functional interaction tests.
