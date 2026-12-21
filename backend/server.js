import "dotenv/config"
import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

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

app.listen(PORT , () => {
    console.log(`Server is running on the port: ${PORT}`)
})
