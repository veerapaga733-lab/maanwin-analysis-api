const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.url === "/") {
    res.end(JSON.stringify({
      status: "online",
      name: "MaanWin Analysis API"
    }));
  } else if (req.url === "/health") {
    res.end(JSON.stringify({
      server: "running"
    }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({
      error: "Not found"
    }));
  }
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("API running on port " + PORT);
});
