import jwt from 'jsonwebtoken'
export const authenticateAdmin = (req , res , next) => {
    try {
        const token = req.cookies.token
        if(!token) {
            return res.status(400).json({
                success: false,
                message: "Authentication required, please login"
            })
        }

        const decoded = jwt.verify(token , process.env.JWT_SECRET)

        req.adminId = decoded.adminId
        next()
    } catch (error) {
        console.error("JWT verification error:", error.name, error.message);
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token. Please login again."
        })
    }
}