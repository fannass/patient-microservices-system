const path = require('path');
require('dotenv').config();

module.exports = {
  appHost: process.env.APP_HOST || '0.0.0.0',
  appPort: Number(process.env.APP_PORT || 3000),
  rabbitmqUrl: process.env.RABBITMQ_URL || 'amqp://admin:admin123@localhost:5672',
  patientQueue: process.env.PATIENT_QUEUE || 'patient_events',
  medicalGrpcAddress: process.env.MEDICAL_GRPC_ADDRESS || 'localhost:50051',
  dbPath: path.resolve(process.cwd(), process.env.DB_PATH || './data/patients.db'),
};
