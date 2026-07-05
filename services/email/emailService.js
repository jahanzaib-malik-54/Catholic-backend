import nodemailer from 'nodemailer';
import { smtpFromEmail, smtpHost, smtpPass, smtpPort, smtpUser, isDevelopment } from '../../config/appConfig.js';

let transporter;

function createSmtpTransport() {
    if (!smtpHost) return null;
    return nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: smtpUser ? { user: smtpUser, pass: smtpPass } : undefined,
    });
}

async function createEtherealTransport() {
    const testAccount = await nodemailer.createTestAccount();
    const t = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass,
        },
    });
    console.log('Ethereal test account created for local email testing:', testAccount.user);
    return { transporter: t, testAccount };
}

// initialize transporter if SMTP is configured
transporter = createSmtpTransport();

const sendEmailToUser = async (toEmail, subject, text, html, attachments = []) => {
    if (!toEmail) throw new Error('Invalid email provided');

    const mailOptions = {
        from: smtpFromEmail,
        to: toEmail,
        subject,
        text,
        html,
        attachments,
    };

    try {
        if (!transporter) {
            // no SMTP configured, create ethereal in dev
            if (isDevelopment) {
                const { transporter: t, testAccount } = await createEtherealTransport();
                transporter = t;
                const info = await transporter.sendMail(mailOptions);
                const preview = nodemailer.getTestMessageUrl(info);
                console.log('Email sent via Ethereal. Preview URL:', preview);
                return info;
            }
            throw new Error('No SMTP configuration available');
        }

        const info = await transporter.sendMail(mailOptions);
        return info;
    } catch (error) {
        console.error('sendEmailToUser error:', error);

        // If auth failed in development, fall back to Ethereal so local flows still work
        const shouldFallback =
            isDevelopment &&
            (error?.code === 'EAUTH' ||
                error?.responseCode === 535 ||
                (error?.response && typeof error.response === 'string' && error.response.includes('Invalid')));
        if (shouldFallback) {
            try {
                const { transporter: t, testAccount } = await createEtherealTransport();
                transporter = t;
                console.warn('Falling back to Ethereal test SMTP due to auth failure. Ethereal credentials:');
                console.warn('  user:', testAccount.user);
                console.warn('  pass:', testAccount.pass);
                const info = await transporter.sendMail(mailOptions);
                const preview = nodemailer.getTestMessageUrl(info);
                console.log('Fallback email sent via Ethereal. Preview URL:', preview);
                return info;
            } catch (err2) {
                console.error('Fallback (Ethereal) email failed:', err2);
            }
        }

        throw new Error('Email sending failed');
    }
};

export default sendEmailToUser;
