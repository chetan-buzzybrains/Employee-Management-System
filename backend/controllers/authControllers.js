import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import {prisma} from '../config/db.js'

export const login = async (req , res) => {
    try {
        const {email , password} = req.body || {}
        if(!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            })
        }

        const admin = await prisma.admin.findUnique({
            where: {
                email : email.trim().toLowerCase()
            }
        })

        if(!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        const isPasswordValid = await bcrypt.compare(password , admin.password)

        if(!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        const token = jwt.sign({adminId : admin.id} , process.env.JWT_SECRET , {expiresIn : "1d"})

        res.cookie("token" , token , {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000,
            path: "/",
        })

        return res.status(200).json({
            success: true,
            message: "Login successful",
            admin: {
                id: admin.id,
                name: admin.name,
                email: admin.email
            },
        })
    } catch (error) {
        console.error("Login error :" , error)

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}

export const getCurrentAdmin = async (req, res) => {
    try {
        const admin = await prisma.admin.findUnique({
            where: {
                id: req.adminId
            },
            select: {
                id: true,
                name: true,
                email: true
            }
        });

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Admin not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Authenticated successfully",
            admin
        });

    } catch (error) {
        console.error("Get current admin error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};