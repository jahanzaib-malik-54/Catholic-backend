import dotenv from 'dotenv';
dotenv.config();

export const isProduction = process.env.NODE_ENV === 'production';
export const isDevelopment = process.env.NODE_ENV !== 'production';

export const ACCESS_TOKEN_EXPIRY = '15m';
export const REFRESH_TOKEN_EXPIRY = '7d';

const requiredEnvVars = ['ACCESS_TOKEN_SECRET', 'REFRESH_TOKEN_SECRET', isProduction ? 'MONGODB_URI' : 'MONGODB_URI_DEV'];
const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key]);
if (missingEnvVars.length > 0) {
    console.error(`[FATAL] Missing required environment variable(s): ${missingEnvVars.join(', ')}`);
    process.exit(1);
}

export const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;
export const refreshTokenSecret = process.env.REFRESH_TOKEN_SECRET;

export const frontendResetPasswordUrl = process.env.FRONTEND_RESET_PASSWORD_URL || 'http://localhost:3000/reset-password';

export const prodApiUrl = process.env.PROD_API_URL || '';
export const devApiUrl = process.env.DEV_API_URL || `http://localhost:${process.env.PORT || 4000}`;

export const smtpHost = process.env.SMTP_HOST;
export const smtpPort = Number(process.env.SMTP_PORT) || 587;
export const smtpUser = process.env.SMTP_USER;
export const smtpPass = process.env.SMTP_PASS;
export const smtpFromEmail = process.env.SMTP_FROM_EMAIL || smtpUser;

export const supportEmail = process.env.SUPPORT_EMAIL || '';
