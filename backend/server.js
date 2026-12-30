import "dotenv/config"
import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import authRoutes from "./routes/authRoutes.js"
import employeeRoutes from "./routes/employeeRoutes.js"
import assetRoutes from "./routes/assetRoutes.js"
import assignmentRoutes from "./routes/assignmentRoutes.js"

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(cookieParser())

app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true
    })
)

app.get("/" , (req , res) => {
    res.status(200).json({
        success: true,
        message: "Employee Management Backend is running!"
    })
})

app.use('/api/auth' , authRoutes)
app.use('/api/employees' , employeeRoutes)
app.use('/api/assets' , assetRoutes)
app.use('/api/assignments' , assignmentRoutes)

app.listen(PORT , () => {
    console.log(`Server is running on the port: ${PORT}`)
})
