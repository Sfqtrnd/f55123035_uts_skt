import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const PROTO_PATH = "./geometry.proto";
const packageDef = protoLoader.loadSync(PROTO_PATH);
const grpcObj = grpc.loadPackageDefinition(packageDef);
const geometry = grpcObj.geometry;

const server = new grpc.Server();

server.addService(geometry.GeometryService.service, {
  Persegi: (call, callback) => {
    const { sisi } = call.request;
    callback(null, { hasil: sisi * sisi });
  },
  PersegiPanjang: (call, callback) => {
    const { panjang, lebar } = call.request;
    callback(null, { hasil: panjang * lebar });
  },
  Segitiga: (call, callback) => {
    const { alas, tinggi } = call.request;
    callback(null, { hasil: 0.5 * alas * tinggi });
  },
  Lingkaran: (call, callback) => {
    const { jari_jari } = call.request;
    callback(null, { hasil: Math.PI * jari_jari * jari_jari });
  },
});

server.bindAsync("localhost:50051", grpc.ServerCredentials.createInsecure(), () => {
  console.log("Server berjalan di port 50051");
  server.start();
});
