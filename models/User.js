import { Schema, model } from 'mongoose';
import { compare, hash } from '../utils/libraryImports.js';
import allowedRoles from '../utils/roles.js';
import { getFullName } from './helper.js';
import passwordHistorySchema from './schema/passwordHistorySchema.js';

const userSchema = new Schema(
    {
        firstName: {
            type: String,
            required: true,
            minlength: [1, 'First name must be at least 1 character long'],
            maxlength: [50, 'First name cannot exceed 50 characters'],
        },
        lastName: {
            type: String,
            required: true,
            minlength: [1, 'Last name must be at least 1 character long'],
            maxlength: [50, 'Last name cannot exceed 50 characters'],
        },
        name: { type: String },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Please provide a valid email address'],
        },
        password: {
            type: String,
            required: true,
            minlength: [6, 'Password must be at least 6 characters long'],
            maxlength: [128, 'Password must be less than 129 characters'],
            validate: {
                validator: function (v) {
                    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(v);
                },
                message: 'Password must contain at least 1 lowercase letter, 1 uppercase letter, 1 number.',
            },
        },

        passwordHistory: [passwordHistorySchema],

        role: { type: String, enum: allowedRoles, default: 'user' },
        refreshTokens: [
            {
                token: { type: String },
                expiresAt: { type: Date },
            },
        ],
        passwordResetExpires: { type: Date },
        passwordResetCode: { type: String },
        status: {
            type: String,
            enum: ['active', 'inactive'],
            default: 'active',
        },
    },
    { timestamps: true }
);

userSchema.pre('findOneAndUpdate', async function (next) {
    const update = this.getUpdate();
    const updatedFirstName = update?.firstName || update?.$set?.firstName;
    const updatedLastName = update?.lastName || update?.$set?.lastName;

    if (updatedFirstName || updatedLastName) {
        const existingUser = await this.model.findOne(this.getQuery()).lean();
        const firstName = updatedFirstName || existingUser?.firstName;
        const lastName = updatedLastName || existingUser?.lastName;
        this.set({ name: getFullName({ firstName, lastName }) });
    }
    next();
});

userSchema.pre('save', async function (next) {
    this.name = getFullName({
        firstName: this?.firstName,
        lastName: this?.lastName,
    });
    if (!this.isModified('password')) return next();

    const hashedNewPassword = await hash(this.password, 10);

    this.passwordHistory.push({
        password: hashedNewPassword,
        createAt: new Date(),
    });

    if (this.passwordHistory.length > 4) {
        this.passwordHistory = this.passwordHistory.slice(-4);
    }

    this.password = hashedNewPassword;
    next();
});

userSchema.methods.comparePassword = async function (password) {
    return await compare(password, this.password);
};

userSchema.methods.compareResetCode = async function (code) {
    if (!this.passwordResetCode || !code) return false;
    return await compare(code, this.passwordResetCode);
};

// Check if new password was used before
userSchema.methods.isPasswordReused = async function (newPassword) {
    for (let entry of this.passwordHistory) {
        const isMatch = await compare(newPassword, entry.password);
        if (isMatch) return true;
    }
    return false;
};

export default model('User', userSchema);
