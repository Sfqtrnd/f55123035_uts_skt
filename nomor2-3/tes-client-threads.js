import { sendRequest } from "./client.js";

const requests = [
  JSON.stringify([{ bentuk: "persegi", parameter: { sisi: 3 } }]),
  JSON.stringify([{ bentuk: "persegi_panjang", parameter: { panjang: 5, lebar: 2 } }]),
  JSON.stringify([{ bentuk: "segitiga", parameter: { alas: 6, tinggi: 4 } }]),
  JSON.stringify([{ bentuk: "lingkaran", parameter: { jari_jari: 7 } }]),
];

requests.forEach((data, i) => {
  setTimeout(() => {
    console.log(`\n Thread ${i + 1} mengirim request...`);
    sendRequest("/geometry", "POST", data);
  }, i * 500);
});
