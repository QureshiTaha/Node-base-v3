import logger from "#utils/logger.js";
import fs from 'fs';
import path, { dirname } from 'path';


// Log all incoming requests
export const requestLogger = (req, res, next) => {
  const info = `${new Date().toISOString()} - ${req.method} ${req.originalUrl} - IP: ${req.ip}`;
  logger.info(info);
  if (!fs.existsSync('./logs')) {
    fs.mkdirSync('./logs');
  }
  fs.appendFileSync(path.join('./logs', 'requests.log'), `${info}\n`);
  next();
};
