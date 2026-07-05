import rateLimit from 'express-rate-limit';

const authRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        errors: [
            {
                message: 'Too many attempts. Please try again later.',
                param: null,
                location: null,
            },
        ],
    },
});

export default authRateLimiter;
