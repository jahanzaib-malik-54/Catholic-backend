import { connect } from 'mongoose';
import dotenv from 'dotenv';
import { isProduction } from './appConfig.js';

dotenv.config();

const connectDB = async () => {
    const mongoURI = isProduction ? process.env.MONGODB_URI : process.env.MONGODB_URI_DEV;
    try {
        console.log('MongoDB connection started . . .');
        await connect(mongoURI);
        console.log('MongoDB connected');
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

export default connectDB;
