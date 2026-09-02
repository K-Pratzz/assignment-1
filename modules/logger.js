// modules/logger.js
// Custom logger module - adds timestamps to log messages (bonus challenge)

function log(message) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${message}`);
}

module.exports = { log };
