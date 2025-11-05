import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();


/**
 * Middleware: verifyToken
 * ----------------------------------
 * Checks for JWT in Authorization header.
 * Validates the token using JWT_SECRET.
 * If valid, attaches decoded user info to req.user and allows request to continue.
 * If invalid or missing, returns 401/403 error.
 */
export const verifyToken = (req, res, next) => {
    console.log("Verifying token...");
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(400).json({ message: "Not token provided"});
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ message: "Invalid or expired token" });
    }
}