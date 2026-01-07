const jwt = require('jsonwebtoken');

function auth(required = true) {
  return (req, res, next) => {
    const header = req.headers.authorization;
    if (!header) {
      if (!required) return next();
      return res.status(401).json({ message: 'Authorization header missing' });
    }

    const [, token] = header.split(' ');
    if (!token) {
      return res.status(401).json({ message: 'Token missing' });
    }

    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = {
        id: payload.id,
        role: payload.role || 'patient',
      };
      return next();
    } catch {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
  };
}

module.exports = { auth };
