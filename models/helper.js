import { randomInt } from 'crypto';
import { userNotFoundError } from '../utils/errorUtils.js';
import { isTokenExpired } from '../utils/tokenUtils.js';
import User from './User.js';

export const getFullName = (user) => {
    const firstName = user?.firstName || '';
    const lastName = user?.lastName || '';
    return `${firstName} ${lastName}`.trim();
};

export const generateRandomPassword = () => {
    const upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const allCharacters = upperCase + lowerCase + numbers;

    let password = '';

    // Ensure at least one uppercase, one lowercase, and one number
    password += upperCase.charAt(randomInt(0, upperCase.length));
    password += lowerCase.charAt(randomInt(0, lowerCase.length));
    password += numbers.charAt(randomInt(0, numbers.length));

    for (let i = password.length; i < 8; i++) {
        password += allCharacters.charAt(randomInt(0, allCharacters.length));
    }

    // Shuffle using Fisher-Yates with a cryptographically secure RNG
    const chars = password.split('');
    for (let i = chars.length - 1; i > 0; i--) {
        const j = randomInt(0, i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    return chars.join('');
};

export const removeRefreshToken = async (refreshToken, userId, next) => {
    try {
        const user = await User.findById(userId);
        if (!user) {
            return next(userNotFoundError());
        }
        user.refreshTokens = user.refreshTokens.filter((t) => {
            if (refreshToken === t.token) return false;
            const expired = isTokenExpired(t.expiresAt);
            return !expired;
        });
        await user.save();
        return true;
    } catch (e) {
        console.error('removeRefreshToken error:', e);
        return null;
    }
};
