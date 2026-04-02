const path = require('path');
require('dotenv').config();

module.exports = {
  grpcHost: process.env.GRPC_HOST || '0.0.0.0',
  grpcPort: Number(process.env.GRPC_PORT || 50051),
  rabbitmqUrl: process.env.RABBITMQ_URL || 'amqp://admin:admin123@localhost:5672',
  patientQueue: process.env.PATIENT_QUEUE || 'patient_events',
  dbPath: path.resolve(process.cwd(), process.env.DB_PATH || './data/medical.db'),
};
