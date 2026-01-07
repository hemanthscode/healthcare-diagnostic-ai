/* MVP: simple console-based logger; can swap for winston later */

function format(level, message, meta) {
  const timestamp = new Date().toISOString();
  const base = `[${timestamp}] [${level.toUpperCase()}] ${message}`;
  if (!meta) return base;
  try {
    return `${base} | ${JSON.stringify(meta)}`;
  } catch {
    return base;
  }
}

const logger = {
  info: (message, meta) => {
    // eslint-disable-next-line no-console
    console.log(format('info', message, meta));
  },
  warn: (message, meta) => {
    // eslint-disable-next-line no-console
    console.warn(format('warn', message, meta));
  },
  error: (message, meta) => {
    // eslint-disable-next-line no-console
    console.error(format('error', message, meta));
  },
};

module.exports = logger;
