const patientModel = require('../models/patientModel');
const grpcClient = require('../grpc/client');
const producer = require('../mq/producer');

function buildPatientId() {
  const randomSuffix = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, '0');
  return `P${Date.now()}${randomSuffix}`;
}

async function registerPatient(req, res) {
  try {
    const { name, birth_date: birthDate, address } = req.body;

    if (!name || !birthDate || !address) {
      res.status(400).json({
        message: 'name, birth_date, and address are required',
      });
      return;
    }

    const patient = await patientModel.createPatient({
      patientId: buildPatientId(),
      name,
      birthDate,
      address,
    });

    await producer.publishPatientCreatedEvent(patient);

    res.status(201).json({
      message: 'Patient registered successfully',
      data: patient,
    });
  } catch (error) {
    console.error('[Service A] Failed to register patient:', error.message);
    res.status(500).json({
      message: 'Failed to register patient',
      error: error.message,
    });
  }
}

async function getPatientList(req, res) {
  try {
    const patients = await patientModel.getAllPatients();
    res.status(200).json({ data: patients });
  } catch (error) {
    console.error('[Service A] Failed to fetch patient list:', error.message);
    res.status(500).json({
      message: 'Failed to fetch patient list',
      error: error.message,
    });
  }
}

async function getPatient(req, res) {
  try {
    const patient = await patientModel.getPatientById(req.params.patientId);

    if (!patient) {
      res.status(404).json({ message: 'Patient not found' });
      return;
    }

    res.status(200).json({ data: patient });
  } catch (error) {
    console.error('[Service A] Failed to fetch patient:', error.message);
    res.status(500).json({
      message: 'Failed to fetch patient',
      error: error.message,
    });
  }
}

async function getPatientWithMedicalRecord(req, res) {
  try {
    const patientId = req.params.patientId;
    const patient = await patientModel.getPatientById(patientId);

    if (!patient) {
      res.status(404).json({ message: 'Patient not found' });
      return;
    }

    const exists = await grpcClient.checkMedicalRecordExists(patientId);
    const medicalRecord = exists ? await grpcClient.getMedicalRecord(patientId) : null;

    res.status(200).json({
      data: {
        patient,
        medical_record_exists: exists,
        medical_record: medicalRecord,
      },
    });
  } catch (error) {
    console.error('[Service A] Failed to fetch aggregated patient data:', error.message);
    res.status(500).json({
      message: 'Failed to fetch aggregated patient data',
      error: error.message,
    });
  }
}

module.exports = {
  registerPatient,
  getPatientList,
  getPatient,
  getPatientWithMedicalRecord,
};
