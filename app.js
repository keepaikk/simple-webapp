const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <title>Simple Web App</title>
        <style>
          body {font-family: sans-serif; max-width: 640px; margin: 2rem auto; padding: 0 1rem;}
        </style>
      </head>
      <body>
        <h1>Hello from AI‑generated app!</h1>
        <p>This is a minimal Express server running on port ${port}.</p>
      </body>
    </html>
  `);
});

app.listen(port, () => console.log(`🚀 App listening on http://localhost:${port}`));
