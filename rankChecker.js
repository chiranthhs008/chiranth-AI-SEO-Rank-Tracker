import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cron from 'node-cron';
import { runChecks } from '../services/rankCheckService.js';
import connectDB from '../config/db.js';

dotenv.config();
connectDB();

// Schedule daily at 02:00 server time
cron.schedule('0 2 * * *', runChecks);
console.log('📅 Rank check worker scheduled daily at 02:00');

// Run once immediately when the worker starts
runChecks().catch((err) => console.error('Initial rank check failed:', err));

// Keep process alive so cron can fire
process.on('SIGINT', () => {
  mongoose.connection.close(() => {
    console.log('🔌 MongoDB connection closed');
    process.exit(0);
  });
});
