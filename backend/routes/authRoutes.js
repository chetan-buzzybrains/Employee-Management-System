import express from 'express'
import { login , getCurrentAdmin} from '../controllers/authControllers.js'
import { authenticateAdmin } from '../middleware/authMiddleware.js'

const router = express.Router()
router.post("/login" , login)

router.get('/me' , authenticateAdmin , getCurrentAdmin)
export default router
