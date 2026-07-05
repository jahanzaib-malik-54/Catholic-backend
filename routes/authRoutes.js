import { Router } from 'express';
import {
    forgotPassword,
    generateNewPassword,
    getCurrentUser,
    login,
    logout,
    refreshToken,
    register,
    resetPassword,
} from '../controllers/authController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import authRateLimiter from '../middlewares/rateLimitMiddleware.js';
import validateRequest from '../middlewares/validateRequest.js';
import forgotPasswordSchema from '../validationSchema/auth/forgotPasswordSchema.js';
import generateNewPasswordSchema from '../validationSchema/auth/generateNewPasswordSchema.js';
import loginSchema from '../validationSchema/auth/loginSchema.js';
import logoutSchema from '../validationSchema/auth/logoutSchema.js';
import refreshTokenSchema from '../validationSchema/auth/refreshTokenSchema.js';
import registerSchema from '../validationSchema/auth/registerSchema.js';
import resetPasswordSchema from '../validationSchema/auth/resetPasswordSchema.js';

const router = Router();

router.post('/register', validateRequest(registerSchema), register);
router.post('/login', authRateLimiter, validateRequest(loginSchema), login);
router.post('/logout', authMiddleware, validateRequest(logoutSchema), logout);
// No auth middleware needed - the refresh token itself is the credential being verified
router.post('/refresh-token', validateRequest(refreshTokenSchema), refreshToken);
router.post('/reset-password', authMiddleware, validateRequest(resetPasswordSchema), resetPassword);
router.post('/forgot-password', validateRequest(forgotPasswordSchema), forgotPassword);
router.post('/generate-new-password', authRateLimiter, validateRequest(generateNewPasswordSchema), generateNewPassword);
router.get('/my-info', authMiddleware, getCurrentUser);

export default router;
