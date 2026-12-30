import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const testConn = async () => {
    try {
        const uri = process.env.MONGO_URI;
        if (!uri) throw new Error("Set MONGO_URI in your .env file");
        await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
        console.log("Database connectivity test PASSED");
        process.exit(0);
    } catch (err) {
        console.error("Database connectivity test FAILED");
        console.error(err);
        process.exit(1);
    }
};

testConn();
