const config = require('../config/config');
const { initDb } = require('../db/connection');
const medicalService = require('../services/medicalService');
const { createRabbitChannel } = require('../../../rabbitmq/connection');

async function startConsumer() {
  await initDb();

  const { channel } = await createRabbitChannel(config.rabbitmqUrl);
  await channel.assertQueue(config.patientQueue, { durable: true });
  channel.prefetch(5);

  console.log(`[Service B][Worker] Waiting messages in queue: ${config.patientQueue}`);

  channel.consume(config.patientQueue, async (message) => {
    if (!message) {
      return;
    }

    try {
      const payload = JSON.parse(message.content.toString());
      await medicalService.handlePatientCreatedEvent(payload);
      channel.ack(message);
    } catch (error) {
      console.error('[Service B][Worker] Failed processing message:', error.message);
      channel.nack(message, false, false);
    }
  });
}

startConsumer().catch((error) => {
  console.error('[Service B][Worker] Startup error:', error.message);
  process.exit(1);
});
