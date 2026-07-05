import J2S from 'joi-to-swagger';
import loginSchema from '../../validationSchema/auth/loginSchema.js';

const { swagger: loginSwaggerSchema } = J2S(loginSchema);

if (loginSwaggerSchema.properties) {
    loginSwaggerSchema.properties.email.default = 'john.doe@example.com';
    loginSwaggerSchema.properties.password.default = 'Password123';
}

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Login'
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "67627b1bf9dfd71bd72e6230"
 *                 role:
 *                   type: string
 *                   example: "user"
 *                 accessToken:
 *                   type: string
 *                   example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *                 refreshToken:
 *                   type: string
 *                   example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       401:
 *         description: Invalid email or password
 *         $ref: '#/components/responses/UnauthorizedError'
 *       423:
 *         description: Account is locked/inactive
 *         $ref: '#/components/responses/LockedError'
 *       429:
 *         $ref: '#/components/responses/TooManyRequestsError'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */

export const loginDoc = loginSwaggerSchema;
