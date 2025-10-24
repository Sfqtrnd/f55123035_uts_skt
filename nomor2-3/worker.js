import { parentPort, workerData } from "worker_threads";

function hitungLuas(data) {
  const hasil = [];
  for (const item of data) {
    let luas = 0;
    switch (item.bentuk) {
      case "persegi":
        luas = Math.pow(item.parameter.sisi, 2);
        break;
      case "persegi_panjang":
        luas = item.parameter.panjang * item.parameter.lebar;
        break;
      case "segitiga":
        luas = 0.5 * item.parameter.alas * item.parameter.tinggi;
        break;
      case "lingkaran":
        luas = Math.PI * Math.pow(item.parameter.jari_jari, 2);
        break;
      default:
        luas = NaN;
    }
    hasil.push({ bentuk: item.bentuk, hasil: luas });
  }
  return hasil;
}

const result = hitungLuas(workerData);
parentPort.postMessage(result);
