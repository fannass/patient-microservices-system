const express = require('express');

const router = express.Router();

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = payload.message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return payload;
}

router.get('/', async (req, res) => {
  try {
    const result = await fetchJson(`${req.serviceABaseUrl}/patients`);
    res.render('index', {
      patients: result.data || [],
      successMessage: req.query.success || '',
      queueMessage: req.query.queue || '',
      errorMessage: '',
    });
  } catch (error) {
    res.render('index', {
      patients: [],
      successMessage: '',
      queueMessage: '',
      errorMessage: `Failed to load patient list: ${error.message}`,
    });
  }
});

router.post('/register', async (req, res) => {
  try {
    const payload = {
      name: req.body.name,
      birth_date: req.body.birth_date,
      address: req.body.address,
    };

    await fetchJson(`${req.serviceABaseUrl}/patients`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const successMessage = encodeURIComponent('Patient successfully created');
    const queueMessage = encodeURIComponent('Event sent to queue');
    res.redirect(`/?success=${successMessage}&queue=${queueMessage}`);
  } catch (error) {
    try {
      const result = await fetchJson(`${req.serviceABaseUrl}/patients`);
      res.status(400).render('index', {
        patients: result.data || [],
        successMessage: '',
        queueMessage: '',
        errorMessage: `Failed to register patient: ${error.message}`,
      });
    } catch (listError) {
      res.status(400).render('index', {
        patients: [],
        successMessage: '',
        queueMessage: '',
        errorMessage: `Failed to register patient: ${error.message}`,
      });
    }
  }
});

router.get('/patient/:id', async (req, res) => {
  try {
    const patientResult = await fetchJson(`${req.serviceABaseUrl}/patients/${req.params.id}`);

    res.render('detail', {
      patient: patientResult.data,
      medicalStatus: null,
      medicalRecord: null,
      statusMessage: '',
      errorMessage: '',
    });
  } catch (error) {
    res.status(404).render('detail', {
      patient: null,
      medicalStatus: null,
      medicalRecord: null,
      statusMessage: '',
      errorMessage: `Failed to load patient detail: ${error.message}`,
    });
  }
});

router.get('/patient/:id/medical', async (req, res) => {
  try {
    const result = await fetchJson(`${req.serviceABaseUrl}/patients/${req.params.id}/full`);
    const patient = result.data.patient;
    const exists = Boolean(result.data.medical_record_exists);

    res.render('detail', {
      patient,
      medicalStatus: exists ? 'EXISTS' : 'NOT FOUND',
      medicalRecord: result.data.medical_record,
      statusMessage: exists ? 'Medical record created successfully' : 'Medical record not found yet',
      errorMessage: '',
    });
  } catch (error) {
    res.status(500).render('detail', {
      patient: null,
      medicalStatus: 'NOT FOUND',
      medicalRecord: null,
      statusMessage: '',
      errorMessage: `Failed to check medical record: ${error.message}`,
    });
  }
});

module.exports = router;
