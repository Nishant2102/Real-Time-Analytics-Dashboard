# Real-time analytics dashboard

A dependency-free browser demo of a rolling API traffic dashboard. It generates **synthetic** requests once per active second. No production telemetry is collected.

## Try it

Open index.html, or run `python3 -m http.server 8000` in this directory and visit http://localhost:8000. Switch from Normal to Peak, pause collection and export the current window to CSV.

The last 60 samples supply the request total, error percentage and nearest-rank 95th percentile across individual response times. The chart shows requests per second. Pausing freezes the window. Reloading clears it.

Run `node --test test.js` with Node 20+ for a lightweight offline behavior check.
