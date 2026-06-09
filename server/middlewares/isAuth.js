import jwt from "jsonwebtoken";
const isAuth = async (req, res, next) => {
    try {
        const token = req.cookies?.token;
        if (!token) {
            return res.status(401).json({ message: "User doesn't have a token" });
        }
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        if (!decodedToken?.userId) {
            return res.status(401).json({ message: "Not a valid token" });
        }

        req.userId = decodedToken.userId;
        next();
    } catch (err) {
        return res.status(401).json({ message: `Error: ${err.message}` });
    }
};

export default isAuth;