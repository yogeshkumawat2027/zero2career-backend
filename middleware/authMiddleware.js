import jwt from 'jsonwebtoken';
import Admin from '../model/Admin.js';

export const isAdmin = async (req, res, next) => {
    try {
        // Get token from header: Authorization: Bearer TOKEN or Authorization: TOKEN
        let token = req.headers.authorization;
        
        if (token?.startsWith('Bearer ')) {
            token = token.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required. Please provide token.'
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key-change-this');

        // Check if admin exists
        const admin = await Admin.findById(decoded.id);
        if (!admin) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. Admin not found.'
            });
        }

        req.admin = admin;
        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
};
