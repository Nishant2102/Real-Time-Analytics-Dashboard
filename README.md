# Request monitor

Switch the load from **Normal** to **Peak** and watch the response times. The page generates fake API requests once a second, so you can try it without running a backend.

Open `index.html` in a browser. The chart shows request volume over the last 60 active seconds. Pause the stream to inspect a particular window or download the requests as a CSV.

The p95 figure uses the individual response times in that window. Sort them from fastest to slowest and take the value at position `ceil(0.95 × count)`, counting from one.

Run `node --test test.js` with Node 20 or newer to check the window, pause button and CSV export.
