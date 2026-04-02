const path = require('path');
const { createRequire } = require('module');

const requireFromServiceCwd = createRequire(path.join(process.cwd(), 'package.json'));
const amqp = requireFromServiceCwd('amqplib');

async function createRabbitChannel(rabbitmqUrl) {
  const connection = await amqp.connect(rabbitmqUrl);
  const channel = await connection.createChannel();

  connection.on('error', (error) => {
    console.error('[RabbitMQ] Connection error:', error.message);
  });

  connection.on('close', () => {
    console.warn('[RabbitMQ] Connection closed');
  });

  return { connection, channel };
}

module.exports = {
  createRabbitChannel,
};
