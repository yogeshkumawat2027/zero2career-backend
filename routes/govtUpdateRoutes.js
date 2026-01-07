import { Router } from "express";
import {
    createGovtUpdate,
    getAllGovtUpdates,
    getGovtUpdateBySlug,
    updateGovtUpdate,
    deleteGovtUpdate
} from "../controllers/govtUpdateController.js";
import { isAdmin } from "../middleware/authMiddleware.js";

const router = Router();

// Public routes
router.get("/govt-updates", getAllGovtUpdates);
router.get("/govt-updates/:slug", getGovtUpdateBySlug);

// Admin only routes
router.post("/govt-updates", isAdmin, createGovtUpdate);
router.put("/govt-updates/:slug", isAdmin, updateGovtUpdate);
router.delete("/govt-updates/:slug", isAdmin, deleteGovtUpdate);

export default router;
