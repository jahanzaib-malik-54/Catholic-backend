import J2S from 'joi-to-swagger';
import forgotPasswordSchema from '../../validationSchema/auth/forgotPasswordSchema.js';

const { swagger: forgotPasswordSwaggerSchema } = J2S(forgotPasswordSchema);

if (forgotPasswordSwaggerSchema.properties) {
    forgotPasswordSwaggerSchema.properties.email.default = 'john.doe@example.com';
}

/**
 * @swagger
 * /auth/forgot-password:
 *   post:
 *     summary: Request a 6-digit password reset code via email
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ForgotPassword'
 *     responses:
 *       200:
 *         description: >
 *           Generic response returned whether or not the email exists in the
 *           system, to avoid leaking account existence.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "If your email exists in our system, you will receive password reset instructions."
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: null
 *       400:
 *         $ref: '#/components/responses/BadRequestError'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */

export const forgotPasswordDoc = forgotPasswordSwaggerSchema;
