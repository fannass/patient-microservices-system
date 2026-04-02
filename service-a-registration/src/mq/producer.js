const config = require('../config/config');
const { createRabbitChannel } = require('../../../rabbitmq/connection');

let channel;

async function getChannel() {
  if (channel) {
    return channel;
  }

  const result = await createRabbitChannel(config.rabbitmqUrl);
  channel = result.channel;
  await channel.assertQueue(config.patientQueue, { durable: true });

  return channel;
}

async function publishPatientCreatedEvent(patient) {
  const mqChannel = await getChannel();

  const message = {
    event: 'PATIENT_CREATED',
    timestamp: new Date().toISOString(),
    data: {
      patient_id: patient.patient_id,
      name: patient.name,
      birth_date: patient.birth_date,
    },
  };

  mqChannel.sendToQueue(config.patientQueue, Buffer.from(JSON.stringify(message)), {
    persistent: true,
  });

  console.log(`[Service A][MQ] Event PATIENT_CREATED published for ${patient.patient_id}`);
}

module.exports = {
  publishPatientCreatedEvent,
};
