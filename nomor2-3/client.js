import http from "http";

export function sendRequest(path, method, data = null) {
  const options = {
    hostname: "localhost",
    port: 3000,
    path,
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  const req = http.request(options, (res) => {
    let body = "";
    res.on("data", (chunk) => {
      body += chunk;
    });
    res.on("end", () => {
      console.log(`\n[${method}] ${path}`);
      console.log("Status Code:", res.statusCode);
      console.log("Response:", body);
    });
  });

  req.on("error", (err) => {
    console.error("Request Error:", err.message);
  });

  if (data) req.write(data);
  req.end();
}
