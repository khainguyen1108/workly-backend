import path from 'path';
import dotenv from 'dotenv-safe';

dotenv.config({
    path: path.join(__dirname, '../../.env'),
    sample: path.join(__dirname, '../../.env.example'),
    allowEmptyValues: true,
});

export const environment = {
    LOG_LEVEL: process.env.LOG_LEVEL || 'debug',
    NODE_ENV: process.env.NODE_ENV || 'DEV',
    PORT: process.env.PORT || 8000,
    PORT_POST_SERVICE: process.env.PORT_POST_SERVICE || 8001
} 
