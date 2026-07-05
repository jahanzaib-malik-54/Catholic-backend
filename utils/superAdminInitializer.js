import User from '../models/User.js';
import { generateRandomPassword } from '../models/helper.js';

const initializeSuperAdminUser = async () => {
    try {
        const superAdminEmail = process.env.SUPER_ADMIN_EMAIL || null;

        const existingAdmin = await User.findOne({
            $or: [{ role: 'admin' }, { email: superAdminEmail }],
        });

        if (!superAdminEmail) {
            if (existingAdmin) {
                console.log('initializeSuperAdminUser: an admin already exists and no SUPER_ADMIN_EMAIL was provided.');
                return;
            }

            console.error(`
        [WARNING] No admin user exists in the system, and SUPER_ADMIN_EMAIL is missing from the environment variables.

        To fix this issue:
        1. Add SUPER_ADMIN_EMAIL to your environment configuration.
        2. Restart the application after setting this variable.

        Note: Without an admin user, you will not be able to log in and manage the system.
      `);
            return;
        }

        if (existingAdmin?.email === superAdminEmail) {
            console.log('initializeSuperAdminUser: admin user already exists with the provided email:', superAdminEmail);
            return;
        }

        const initialPassword = process.env.SUPER_ADMIN_DEFAULT_PASSWORD || generateRandomPassword();
        const newAdmin = new User({
            firstName: 'Super',
            lastName: 'Admin',
            email: superAdminEmail,
            password: initialPassword,
            role: 'admin',
        });

        await newAdmin.save();
        console.log('Admin user created successfully. Update the password after first login.');
    } catch (error) {
        console.error('Error initializing admin user:', error.message);
    }
};

export default initializeSuperAdminUser;
