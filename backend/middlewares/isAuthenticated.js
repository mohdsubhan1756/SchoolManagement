import jwt from 'jsonwebtoken';

const isAuthenticated = (req, res, next) => {
    try {
        const token = req.cookies.token;
        // console.log(req.cookies)

        if (!token) {
            // console.log("token", token)
            return res.status(401).json({ message: 'User not authenticated' });
        }

        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) {
                return res.status(401).json({ message: 'Token is not valid' });
            }
            req.userId = decoded.id;
            next();
        });
    } catch (error) {
        console.error("Error in isAuthenticated middleware:", error);
        res.status(500).json({ message: 'Server error' });
    }
};

export default isAuthenticated;
