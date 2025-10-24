import { sendRequest } from "./client.js";

sendRequest("/", "GET");

sendRequest(
  "/geometry",
  "POST",
  JSON.stringify([
    {
      bentuk: "persegi",
      parameter: { sisi: 5 },
    },
    {
      bentuk: "segitiga",
      parameter: { alas: 10, tinggi: 5 },
    },
  ])
);
