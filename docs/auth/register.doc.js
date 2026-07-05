import J2S from 'joi-to-swagger';
import registerSchema from '../../validationSchema/auth/registerSchema.js';

const { swagger: registerSwaggerSchema } = J2S(registerSchema);

if (registerSwaggerSchema.properties) {
    registerSwaggerSchema.properties.firstName.default = 'John';
    registerSwaggerSchema.properties.lastName.default = 'Doe';
    registerSwaggerSchema.properties.email.default = 'john.doe@example.com';
    registerSwaggerSchema.properties.password.default = 'Password123';
}

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Register'
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User registered successfully.
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: null
 *       400:
 *         description: Validation error or email already exists
 *         $ref: '#/components/responses/BadRequestError'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */

export const registerDoc = registerSwaggerSchema;
