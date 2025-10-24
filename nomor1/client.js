import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import readline from "node:readline/promises";

const PROTO_PATH = "./geometry.proto";
const packageDef = protoLoader.loadSync(PROTO_PATH);
const grpcObj = grpc.loadPackageDefinition(packageDef);
const client = new grpcObj.geometry.GeometryService(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("pilih salah satu");
  console.log("1. Persegi");
  console.log("2. Persegi Panjang");
  console.log("3. Segitiga");
  console.log("4. Lingkaran\n");

  const option = await rl.question("Pilih bentuk (1-4): ");

  switch (option) {
    case "1": {
      const sisi = parseFloat(await rl.question("Masukkan sisi persegi: "));
      client.Persegi({ sisi }, (err, res) => {
        if (err) console.error(err);
        else console.log(`Luas persegi = ${res.hasil}`);
      });
      break;
    }
    case "2": {
      const panjang = parseFloat(await rl.question("Masukkan panjang: "));
      const lebar = parseFloat(await rl.question("Masukkan lebar: "));
      client.PersegiPanjang({ panjang, lebar }, (err, res) => {
        if (err) console.error(err);
        else console.log(`Luas persegi panjang = ${res.hasil}`);
      });
      break;
    }
    case "3": {
      const alas = parseFloat(await rl.question("Masukkan alas: "));
      const tinggi = parseFloat(await rl.question("Masukkan tinggi: "));
      client.Segitiga({ alas, tinggi }, (err, res) => {
        if (err) console.error(err);
        else console.log(`Luas segitiga = ${res.hasil}`);
      });
      break;
    }
    case "4": {
      const jari_jari = parseFloat(await rl.question("Masukkan jari-jari lingkaran: "));
      client.Lingkaran({ jari_jari }, (err, res) => {
        if (err) console.error(err);
        else console.log(`Luas lingkaran = ${res.hasil}`);
      });
      break;
    }
    default:
      console.log("Pilihan tidak valid.");
  }

  rl.close();
}
main();
