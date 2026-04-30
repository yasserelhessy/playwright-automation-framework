import * as winston from 'winston';
import colors from  '@colors/colors';
import dotenv from 'dotenv';

dotenv.config({path: './env/.env'});    

//define custom log levels and colors

const myFormat= winston.format.printf(function({ level, message, timestamp })   {
  let colorizedMessage = message;
  switch (level) {
    case 'error':
      colorizedMessage = colors.red(String(message));
      break;
    case 'warn':
      colorizedMessage = colors.yellow(String(message));
      break;
    case 'info':
      colorizedMessage = colors.green(String(message));
      break;
    case 'debug':
      colorizedMessage = colors.blue(String(message));
      break;
  }
    return `${timestamp} [${level.toUpperCase()}]: ${colorizedMessage}`;

});
//create a logger instance with the custom format and transports
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    myFormat
  ),
  transports: [
    new winston.transports.Console()
  ]
}); 

export default logger;