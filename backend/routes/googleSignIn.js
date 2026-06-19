import express from 'express';
import User from '../models/user';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';

const router = express.Router();
const oauthClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

router.post('/auth/google', async (req, res) => {
    const { credential } = req.body;

    if (!credential) {
        return res.status(400).json({ message: 'Google credential missing' });
    }

    try {
        const ticket = await oauthClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        if (!payload || !payload.email) {
            return res.status(400).json({ message: 'Invalid Google payload' });
        }

        const email = payload.email;
        const username = payload.name || email.split('@')[0];

        let user = await User.findOne({ email });
        if (!user) {
            user = new User({
                username,
                email,
                password: Math.random().toString(36).slice(-16)
            });
            await user.save();
        }

        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            console.error('JWT_SECRET is not configured');
            return res.status(500).json({ message: 'Server configuration error' });
        }

        const token = jwt.sign({ user_id: user._id }, jwtSecret);
        res.json({ message: 'Google login successful', user_id: user._id, username: user.username, token });
    } catch (error) {
        console.error('Google auth error:', error);
        res.status(401).json({ message: 'Invalid Google token' });
    }
});

export default router;