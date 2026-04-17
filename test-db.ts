import dbConnect from './lib/mongodb';
import mongoose from 'mongoose';

async function test() {
    console.log('Testing connection...');
    try {
        await dbConnect();
        console.log('Connected successfully!');
        process.exit(0);
    } catch (e) {
        console.error('Connection failed:', e.message);
        process.exit(1);
    }
}

test();
