import { ACCESS_TOKEN_EXPIRY, accessTokenSecret, REFRESH_TOKEN_EXPIRY, refreshTokenSecret } from '../config/appConfig.js';
import BlacklistedToken from '../models/BlacklistedToken.js';
import { isValidDate, isValidUnixTimestamp } from './dateUtils.js';
import { decode, sign } from './libraryImports.js';

export const generateTokens = (user) => {
    const accessToken = sign({ id: user._id, role: user.role }, accessTokenSecret, { expiresIn: ACCESS_TOKEN_EXPIRY });

    const refreshToken = sign({ id: user._id }, refreshTokenSecret, {
        expiresIn: REFRESH_TOKEN_EXPIRY,
    });

    return { accessToken, refreshToken };
};

export const isTokenExpired = (expiresAt) => {
    if (isValidUnixTimestamp(expiresAt)) {
        const expirationTime = expiresAt * 1000;
        return Date.now() > expirationTime;
    } else if (isValidDate(expiresAt)) {
        const expirationTime = new Date(expiresAt).getTime();
        return Date.now() > expirationTime;
    }
    return true;
};

/**
 * Blacklist a JWT token
 * @param {string} token - JWT token to blacklist
 */
export const blacklistToken = async (token) => {
    try {
        const decoded = decode(token);

        if (!decoded?.exp) return;

        const expiresAt = new Date(decoded.exp * 1000);

        await BlacklistedToken.create({ token, expiresAt });
    } catch (error) {
        console.error('Error blacklisting token:', error.message);
    }
};

export const getTokenFromRequest = (req) => {
    return req.header('Authorization')?.replace(/^bearer\s+/i, '');
};
