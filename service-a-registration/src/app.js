const express = require('express');
const config = require('./config/config');
const { initDb } = require('./db/connection');
const patientController = require('./controllers/patientController');

async function startApp() {
  await initDb();

  const app = express();
  app.use(express.json());

  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', service: 'service-a-registration' });
  });

  app.post('/patients', patientController.registerPatient);
  app.get('/patients', patientController.getPatientList);
  app.get('/patients/:patientId', patientController.getPatient);
  app.get('/patients/:patientId/full', patientController.getPatientWithMedicalRecord);

  app.listen(config.appPort, config.appHost, () => {
    console.log(`[Service A] Running at http://${config.appHost}:${config.appPort}`);
  });
}

startApp().catch((error) => {
  console.error('[Service A] Startup error:', error.message);
  process.exit(1);
});
