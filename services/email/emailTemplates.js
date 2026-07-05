import { projectName } from '../../utils/constants.js';

export const welcomeEmailTemplate = (name) => {
    return `
    <div style="font-family: Arial, sans-serif; color: #333;">
      <h2>Hi ${name},</h2>
      <p>Welcome to ${projectName}! Your account has been created successfully.</p>
      <p>We're glad to have you as part of our community.</p>
    </div>
  `;
};

export const forgotPasswordEmailTemplate = (name, resetCode) => {
    return `
    <div style="font-family: Arial, sans-serif; color: #333;">
      <h2>Hi ${name},</h2>
      <p>A request has been received to change the password for your ${projectName} account.</p>
      <p style="margin-top: 20px; font-size: 24px; font-weight: bold; letter-spacing: 4px;">${resetCode}</p>
      <p>Use this 6-digit code to verify your identity and set a new password. This code will expire in 10 minutes.</p>
      <p>If you didn't request this, you can safely ignore this email.</p>
    </div>
  `;
};

export const passwordResetConfirmationEmailTemplate = (name) => {
    return `
    <div style="font-family: Arial, sans-serif; color: #333;">
      <h2>Hi ${name},</h2>
      <p>
        The password for your ${projectName} account has been recently updated.
        If you did not make this change, please contact us immediately.
      </p>
      <p style="margin-top: 20px;">Thank you,<br>The ${projectName} Team</p>
    </div>
  `;
};
