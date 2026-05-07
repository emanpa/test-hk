// cPanel / Phusion Passenger startup file for Next.js.
// Boots Next.js programmatically and serves it on the port Passenger assigns.

const next = require("next");

const port = parseInt(process.env.PORT || "3000", 10);
const dev = process.env.NODE_ENV !== "production";

const app = next({ dev });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    const { createServer } = require("http");
    createServer((req, res) => handle(req, res)).listen(port, () => {
      console.log(`> HK Academy ready on port ${port}`);
    });
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
