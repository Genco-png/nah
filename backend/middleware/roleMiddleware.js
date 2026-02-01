function roleMiddleware(allowedRoles) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: 'Akses ditolak. Anda tidak memiliki permission untuk aksi ini.'
            });
        }

        next();
    };
}

module.exports = roleMiddleware;
