const path = require('path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const config = require('../config/config');
const { initDb } = require('../db/connection');
const medicalService = require('../services/medicalService');

const protoPath = path.resolve(__dirname, '../../../proto/medical.proto');
const packageDefinition = protoLoader.loadSync(protoPath, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const proto = grpc.loadPackageDefinition(packageDefinition).medical;

async function startGrpcServer() {
  await initDb();

  const server = new grpc.Server();
  server.addService(proto.MedicalService.service, {
    GetMedicalRecord: medicalService.getMedicalRecord,
    CheckMedicalRecordExists: medicalService.checkMedicalRecordExists,
  });

  const bindAddress = `${config.grpcHost}:${config.grpcPort}`;
  server.bindAsync(bindAddress, grpc.ServerCredentials.createInsecure(), (error) => {
    if (error) {
      console.error('[Service B][gRPC] Failed to bind server:', error.message);
      process.exit(1);
    }

    server.start();
    console.log(`[Service B][gRPC] Listening on ${bindAddress}`);
  });
}

startGrpcServer().catch((error) => {
  console.error('[Service B][gRPC] Startup error:', error.message);
  process.exit(1);
});
