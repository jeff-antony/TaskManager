import jwt from 'jsonwebtoken';
import { poolPromise } from '../dataBase/db.js';

export const protect = async (req, res, next) => {
    try {
        let token;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ message: 'Not authorized, no token' });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Get user from the token using stored procedure
        const db = await poolPromise;
        const result = await db.request()
            .input('Email', decoded.email)
            .execute('sp_GetEmployeeByEmail');

        if (!result.recordset[0]) {
            return res.status(401).json({ message: 'Not authorized, user not found' });
        }

        req.user = result.recordset[0];
        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        res.status(401).json({ message: 'Not authorized, token failed' });
    }
};

