# Suno-Native AI Cloud DAW

A browser-based DAW powered entirely by the Suno V5 API for generation and stem-splitting. The frontend is built with React + Vite + Tone.js, while a lightweight Express proxy protects credentials and relays audio assets to bypass CORS limitations.

## Getting Started

1. **Install dependencies** (requires npm workspaces):
   ```bash
   npm install
   ```
2. **Run the proxy server** (needs `SUNO_API_KEY` in your env):
   ```bash
   npm run server
   ```
3. **Run the frontend**:
   ```bash
   npm run dev
   ```

## Architecture

- `client/`: React UI featuring a generator panel, split workflow, Wavesurfer multitrack timeline, and Tone.js mixer controls.
- `server/`: Express proxy providing `/api/suno/*` routes for generation, stem splitting (`split_stem`), polling, credit checks, and an `/api/proxy-audio` media relay.

The default Vite dev server proxies `/api` calls to `http://localhost:4000` so both services can run together during development.
