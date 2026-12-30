import express from "express";


import {
    getAssignments,
    assignAsset
} from "../controllers/assignmentControllers.js";

import {
    authenticateAdmin
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
    "/",
    authenticateAdmin,
    getAssignments
);

router.post(
    "/",
    authenticateAdmin,
    assignAsset
);

export default router;
