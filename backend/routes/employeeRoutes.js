import express from 'express'
import { authenticateAdmin } from '../middleware/authMiddleware.js'

// CHANGED: Import both controller functions
import {
    addEmployee,
    getEmployees
} from '../controllers/employeeControllers.js'

const router = express.Router()

// Existing protected POST route
router.post("/add", authenticateAdmin, addEmployee)

// NEW: Protected GET route
router.get("/", authenticateAdmin, getEmployees)

export default router