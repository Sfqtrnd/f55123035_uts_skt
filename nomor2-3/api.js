import express from "express";
import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const PROTO_PATH = "./geometry.proto";

const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const grpcObj = grpc.loadPackageDefinition(packageDefinition);
const client = new grpcObj.geometry.GeometryService(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

const app = express();
app.use(express.json());

app.post("/geometry", async (req, res) => {
  const data = req.body;

  if (!Array.isArray(data)) {
    return res.status(400).json({ error: "Request body harus berupa array" });
  }

  const hasilSemua = [];
  let selesai = 0;
  data.forEach((item, i) => {
    client.hitungLuas(item, (err, response) => {
      selesai++;
      if (err) {
        hasilSemua.push({
          bentuk: item.bentuk,
          error: err.message,
        });
      } else {
        hasilSemua.push({
          bentuk: item.bentuk,
          hasil: response.hasil,
        });
      }

      if (selesai === data.length) {
        res.json(hasilSemua);
      }
    });
  });
});

app.listen(3000, () => {
  console.log("Server Express berjalan di http://localhost:3000");
});
