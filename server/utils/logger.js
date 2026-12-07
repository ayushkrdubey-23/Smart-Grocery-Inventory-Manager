export const logger = {
  info: (msg, meta) => {
    const entry = { level: "info", message: msg, timestamp: new Date().toISOString(), ...meta };
    console.log(JSON.stringify(entry));
  },
  warn: (msg, meta) => {
    const entry = { level: "warn", message: msg, timestamp: new Date().toISOString(), ...meta };
    console.warn(JSON.stringify(entry));
  },
  error: (msg, meta) => {
    const entry = { level: "error", message: msg, timestamp: new Date().toISOString(), ...meta };
    console.error(JSON.stringify(entry));
  },
};
