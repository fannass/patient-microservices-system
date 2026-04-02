const { getDbHelpers } = require('../db/connection');

async function createInitialMedicalRecord(patientId) {
  const { run } = getDbHelpers();
  const now = new Date().toISOString();

  await run(
    `
      INSERT INTO medical_records (patient_id, diagnosis, notes, created_at, updated_at)
      VALUES (?, 'Initial assessment pending', 'Record created from registration event', ?, ?)
      ON CONFLICT(patient_id) DO NOTHING
    `,
    [patientId, now, now]
  );
}

async function getMedicalRecordByPatientId(patientId) {
  const { get } = getDbHelpers();

  return get(
    `
      SELECT patient_id, diagnosis, notes, created_at, updated_at
      FROM medical_records
      WHERE patient_id = ?
    `,
    [patientId]
  );
}

async function checkMedicalRecordExists(patientId) {
  const record = await getMedicalRecordByPatientId(patientId);
  return Boolean(record);
}

module.exports = {
  createInitialMedicalRecord,
  getMedicalRecordByPatientId,
  checkMedicalRecordExists,
};
