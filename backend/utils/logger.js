const winston = require('winston');
const path = require('path');

const logFormat = winston.format.printf(({ timestamp, level, message }) => {
    return `${timestamp} [${level}]: ${message}`;
});


const createLogger = (serviceName) => {
    const logDir = path.join(__dirname, 'logs');
    if (!require('fs').existsSync(logDir)) {
        require('fs').mkdirSync(logDir);  
    }

    return winston.createLogger({
        level: 'info',  
        format: winston.format.combine(
            winston.format.timestamp(),
            logFormat
        ),
        transports: [
            new winston.transports.File({
                filename: path.join(logDir, `${serviceName}_error.log`),  
                level: 'error',  
            }),
            new winston.transports.File({
                filename: path.join(logDir, `${serviceName}_combined.log`),  
            }),
            new winston.transports.Console({
                format: winston.format.combine(
                    winston.format.colorize(),
                    winston.format.simple()
                )
            })
        ]
    });
};

if (process.env.NODE_ENV !== 'production') {
    createLogger('default').add(new winston.transports.Console({
        format: winston.format.simple()
    }));
}

module.exports = createLogger;
