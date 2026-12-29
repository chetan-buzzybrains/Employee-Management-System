import express from "express"

import { addAsset , getAssets } from "../controllers/assetControllers.js"
import {authenticateAdmin} from "../middleware/authMiddleware.js"

const router = express.Router()
router.post("/add" , authenticateAdmin , addAsset)
router.get("/" , authenticateAdmin , getAssets)

export default router