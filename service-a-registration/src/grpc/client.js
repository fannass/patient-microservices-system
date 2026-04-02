const path = require('path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const config = require('../config/config');

const protoPath = path.resolve(__dirname, '../../../proto/medical.proto');
const packageDefinition = protoLoader.loadSync(protoPath, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const proto = grpc.loadPackageDefinition(packageDefinition).medical;

const client = new proto.MedicalService(
  config.medicalGrpcAddress,
  grpc.credentials.createInsecure()
);

function callUnary(methodName, payload) {
  return new Promise((resolve, reject) => {
    client[methodName](payload, (error, response) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(response);
    });
  });
}

async function checkMedicalRecordExists(patientId) {
  const result = await callUnary('CheckMedicalRecordExists', { patient_id: patientId });
  return result.exists;
}

async function getMedicalRecord(patientId) {
  try {
    return await callUnary('GetMedicalRecord', { patient_id: patientId });
  } catch (error) {
    if (error.code === grpc.status.NOT_FOUND) {
      return null;
    }
    throw error;
  }
}

module.exports = {
  checkMedicalRecordExists,
  getMedicalRecord,
};
