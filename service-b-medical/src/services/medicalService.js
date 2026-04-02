const grpc = require('@grpc/grpc-js');
const medicalModel = require('../models/medicalModel');

async function handlePatientCreatedEvent(message) {
  if (!message || message.event !== 'PATIENT_CREATED' || !message.data?.patient_id) {
    return;
  }

  await medicalModel.createInitialMedicalRecord(message.data.patient_id);
  console.log(`[Service B][Worker] Initial record ensured for patient ${message.data.patient_id}`);
}

async function getMedicalRecord(call, callback) {
  try {
    const { patient_id: patientId } = call.request;
    const record = await medicalModel.getMedicalRecordByPatientId(patientId);

    if (!record) {
      callback({
        code: grpc.status.NOT_FOUND,
        message: `Medical record not found for patient ${patientId}`,
      });
      return;
    }

    callback(null, record);
  } catch (error) {
    callback({
      code: grpc.status.INTERNAL,
      message: error.message,
    });
  }
}

async function checkMedicalRecordExists(call, callback) {
  try {
    const { patient_id: patientId } = call.request;
    const exists = await medicalModel.checkMedicalRecordExists(patientId);
    callback(null, { exists });
  } catch (error) {
    callback({
      code: grpc.status.INTERNAL,
      message: error.message,
    });
  }
}

module.exports = {
  handlePatientCreatedEvent,
  getMedicalRecord,
  checkMedicalRecordExists,
};
