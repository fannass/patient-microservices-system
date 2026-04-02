const { getDbHelpers } = require('../db/connection');

async function createPatient({ patientId, name, birthDate, address }) {
  const { run } = getDbHelpers();
  const createdAt = new Date().toISOString();

  await run(
    `
      INSERT INTO patients (patient_id, name, birth_date, address, created_at)
      VALUES (?, ?, ?, ?, ?)
    `,
    [patientId, name, birthDate, address, createdAt]
  );

  return {
    patient_id: patientId,
    name,
    birth_date: birthDate,
    address,
    created_at: createdAt,
  };
}

async function getPatientById(patientId) {
  const { get } = getDbHelpers();

  return get(
    `
      SELECT patient_id, name, birth_date, address, created_at
      FROM patients
      WHERE patient_id = ?
    `,
    [patientId]
  );
}

async function getAllPatients() {
  const { all } = getDbHelpers();

  return all(
    `
      SELECT patient_id, name, birth_date, address, created_at
      FROM patients
      ORDER BY created_at DESC
    `
  );
}

module.exports = {
  createPatient,
  getPatientById,
  getAllPatients,
};
