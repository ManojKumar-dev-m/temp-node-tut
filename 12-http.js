const http = require("http");

const server = http.createServer((req, res) => {
  // console.log(req);
  // res.write("Welcome to the Node Tutorial");
  // res.end();
  if (req.url === "/") {
    res.end("Welcome to the Node Tutorial");
  } else if (req.url === "/about") {
    res.end("It is the About Page");
  } else
    res.end(
      `
      <h1>Oops</h1>
      <p>Cannot Find the page looking for</p>
      <a href="/">back to home</a>
    `,
    );
});

server.listen(5000);
