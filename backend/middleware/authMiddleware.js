import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 🛑 Check token presence
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // 🔍 Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 💡 Attach user info to request object
    req.user = {
      id: decoded.userId,
      role: decoded.role
    };

    next(); // ✅ Allow access
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

export default authMiddleware;
