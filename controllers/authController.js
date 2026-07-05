import crypto from 'crypto';
import { refreshTokenSecret, REFRESH_TOKEN_EXPIRY, isDevelopment } from '../config/appConfig.js';
import { getFullName, removeRefreshToken } from '../models/helper.js';
import User from '../models/User.js';
import sendEmailToUser from '../services/email/emailService.js';
import { hash } from '../utils/libraryImports.js';
import {
    forgotPasswordEmailTemplate,
    passwordResetConfirmationEmailTemplate,
    welcomeEmailTemplate,
} from '../services/email/emailTemplates.js';
import { projectName } from '../utils/constants.js';
import { createExpiryTimestamp } from '../utils/dateUtils.js';
import { createError, PasswordReuseError } from '../utils/errorUtils.js';
import { verify } from '../utils/libraryImports.js';
import { sendSuccessResponse } from '../utils/responseUtils.js';
import { blacklistToken, generateTokens, isTokenExpired } from '../utils/tokenUtils.js';

const PASSWORD_RESET_GENERIC_RESPONSE = 'If your email exists in our system, you will receive password reset instructions.';

async function sendPasswordResetConfirmationEmail(user) {
    const { email, name } = user;
    const subject = `${name}, your password has been updated`;
    const text =
        `Hi ${name},\n\nYour password has been changed successfully. ` +
        `If you didn't make this change, please contact support immediately.\n\n` +
        `Best regards,\nThe ${projectName} Team`;
    await sendEmailToUser(email, subject, text, passwordResetConfirmationEmailTemplate(name));
}

async function sendForgotPasswordEmail(user, passwordResetCode) {
    const { email, name } = user;
    console.log('🚀 ~ sendForgotPasswordEmail ~ passwordResetCode:', passwordResetCode);
    const subject = `${name}, your password reset code`;
    const text =
        `Hi ${name},\n\nYou requested to reset your password. ` +
        `Use the following 6-digit verification code to continue: ${passwordResetCode}.\n\n` +
        `This code will expire in 10 minutes.\n\nBest regards,\nThe ${projectName} Team`;
    await sendEmailToUser(email, subject, text, forgotPasswordEmailTemplate(name, passwordResetCode));
}

export async function register(req, res, next) {
    try {
        const { email } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser?.email === email) {
            return next(
                createError({
                    message: 'Email already exists',
                    statusCode: 400,
                    param: 'email',
                    value: email,
                })
            );
        }

        const user = new User(req.body);
        const name = getFullName(user);

        const subject = `Welcome to ${projectName}!`;
        const text =
            `Hi ${name},\n\nThank you for registering! Your account has been created successfully.\n\n` +
            `Best regards,\nThe ${projectName} Team`;
        await sendEmailToUser(email, subject, text, welcomeEmailTemplate(name));

        await user.save();

        return sendSuccessResponse(res, null, {
            message: 'User registered successfully.',
            status: 201,
        });
    } catch (error) {
        if (error?.name === 'ValidationError') {
            error.statusCode = 400;
        }
        return next(error);
    }
}

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return next(
                createError({
                    message: 'Please check your email and password, then try again',
                    statusCode: 401,
                })
            );
        }
        if (user.status === 'inactive') {
            return next(
                createError({
                    message: 'Your account is locked, Please contact support.',
                    statusCode: 423,
                })
            );
        }

        const isValidPassword = await user.comparePassword(password);
        if (!isValidPassword) {
            return next(
                createError({
                    message: 'Please check your email and password, then try again',
                    statusCode: 401,
                })
            );
        }

        const { _id, role } = user;
        const { accessToken, refreshToken } = generateTokens(user);

        user.refreshTokens.push({
            token: refreshToken,
            expiresAt: createExpiryTimestamp(REFRESH_TOKEN_EXPIRY),
        });
        await user.save();

        return res.json({
            id: _id,
            role,
            accessToken,
            refreshToken,
        });
    } catch (err) {
        console.error('Login error:', err);
        return next(createError({ message: 'Error during login', statusCode: 500 }));
    }
};

export const logout = async (req, res, next) => {
    const { refreshToken } = req.body;
    const { id, token } = req.user || {};
    try {
        await removeRefreshToken(refreshToken, id, next);
        await blacklistToken(token);

        return sendSuccessResponse(res, null, { message: 'Logged out successfully' });
    } catch (error) {
        console.error('Error logging out:', error);
        return next(createError({ message: 'Failed to log out, please try again', statusCode: 500 }));
    }
};

export async function refreshToken(req, res) {
    try {
        const { refreshToken } = req.body;

        const decoded = verify(refreshToken, refreshTokenSecret);
        const user = await User.findOne({
            _id: decoded.id,
            'refreshTokens.token': refreshToken,
            'refreshTokens.expiresAt': { $gt: new Date() },
        });

        if (!user) {
            return res.status(400).json({ message: 'Invalid refresh token' });
        }

        const tokens = generateTokens(user);

        user.refreshTokens = user.refreshTokens.filter((t) => {
            const expired = isTokenExpired(t.expiresAt);
            const isUsedToken = t.token === refreshToken;
            return !expired && !isUsedToken;
        });
        user.refreshTokens.push({
            token: tokens.refreshToken,
            expiresAt: createExpiryTimestamp(REFRESH_TOKEN_EXPIRY),
        });
        await user.save();

        return res.json({
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
        });
    } catch (error) {
        console.error('Refresh token error:', error);
        return res.status(401).json({ message: 'Invalid refresh token' });
    }
}

export async function resetPassword(req, res, next) {
    try {
        const { currentPassword, newPassword } = req.body;
        const userId = req.user.id;
        const user = await User.findById(userId);

        const isValidPassword = await user.comparePassword(currentPassword);
        if (!isValidPassword) {
            return next(
                createError({
                    message: 'Current password is incorrect',
                    statusCode: 400,
                    param: 'currentPassword',
                    value: currentPassword,
                })
            );
        }

        const reused = await user.isPasswordReused(newPassword);
        if (reused) {
            return next(PasswordReuseError(newPassword));
        }

        user.password = newPassword;
        await user.save();
        await sendPasswordResetConfirmationEmail(user);

        return res.json({ message: 'Password updated successfully' });
    } catch (error) {
        console.error('Reset password error:', error);
        return next(createError({ message: 'Error resetting password', statusCode: 500 }));
    }
}

export async function generateNewPassword(req, res, next) {
    try {
        const { resetCode, newPassword } = req.body;
        const normalizedResetCode = resetCode?.toString().trim();

        const candidates = await User.find({
            passwordResetCode: { $exists: true, $ne: null },
            passwordResetExpires: { $gt: Date.now() },
        });

        let user = null;
        for (const candidate of candidates) {
            if (await candidate.compareResetCode(normalizedResetCode)) {
                user = candidate;
                break;
            }
        }

        if (!user) {
            return next(
                createError({
                    message: 'Invalid or expired reset code',
                    statusCode: 400,
                    param: 'resetCode',
                    value: normalizedResetCode,
                })
            );
        }

        const reused = await user.isPasswordReused(newPassword);
        if (reused) {
            return next(PasswordReuseError(newPassword));
        }

        user.password = newPassword;
        user.passwordResetCode = undefined;
        user.passwordResetExpires = undefined;
        await user.save();

        await sendPasswordResetConfirmationEmail(user);

        return res.json({ message: 'Password updated successfully' });
    } catch (error) {
        console.error('Generate new password error:', error);
        return next(error);
    }
}

export async function forgotPassword(req, res, next) {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return sendSuccessResponse(res, null, {
                message: PASSWORD_RESET_GENERIC_RESPONSE,
            });
        }

        const passwordResetCode = crypto.randomInt(100000, 1000000).toString().padStart(6, '0');
        user.passwordResetCode = await hash(passwordResetCode, 10);
        user.passwordResetExpires = Date.now() + 600000; // 10 minutes
        await user.save();

        try {
            await sendForgotPasswordEmail(user, passwordResetCode);
        } catch (err) {
            console.error('Failed to send forgot-password email:', err);
            // In development, return the error so you can debug from Postman
            if (isDevelopment) {
                return res.status(500).json({ message: 'Failed to send email', error: err?.message || String(err) });
            }
            // In production, do not reveal email errors to callers — fall through to generic response
        }

        return sendSuccessResponse(res, null, {
            message: PASSWORD_RESET_GENERIC_RESPONSE,
        });
    } catch (error) {
        console.error('Forgot password error:', error);
        if (error?.name === 'ValidationError') {
            error.statusCode = 400;
        }
        return next(error);
    }
}

export async function getCurrentUser(req, res, next) {
    try {
        const user = await User.findById(req.user.id).select('firstName lastName name email role status');
        if (!user) {
            return next(createError({ message: 'User not found!', statusCode: 404 }));
        }
        return sendSuccessResponse(res, user, { message: 'success' });
    } catch (error) {
        console.error('Get current user error:', error);
        return next(createError({ message: 'Error fetching current user', statusCode: 500 }));
    }
}
