const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');

dotenv.config();

const users = [
    {
        name: 'Demo User',
        email: 'demo@example.com',
        password: 'password123',
        role: 'user',
        isVerified: true,
        heightCm: 175,
        weightKg: 70,
        goal: 'maintain'
    },
    {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
        isVerified: true
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        for (const user of users) {
            const exists = await User.findOne({ email: user.email });
            if (exists) {
                console.log(`User ${user.email} already exists`);
                // Ensure verify is true
                exists.isVerified = true;
                if (user.role === 'admin') exists.role = 'admin';
                await exists.save();
            } else {
                await User.create(user);
                console.log(`Created user: ${user.email}`);
            }
        }

        console.log('Seeding Complete!');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedDB();
