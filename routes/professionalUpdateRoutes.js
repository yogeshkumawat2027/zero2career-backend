import { Router } from "express";
import {
    createProfessionalUpdate,
    getAllProfessionalUpdates,
    getProfessionalUpdateBySlug,
    updateProfessionalUpdate,
    deleteProfessionalUpdate
} from "../controllers/professionalUpdateController.js";
import { isAdmin } from "../middleware/authMiddleware.js";

const router = Router();

// Public routes
router.get("/professional-updates", getAllProfessionalUpdates);
router.get("/professional-updates/:slug", getProfessionalUpdateBySlug);

// Admin only routes
router.post("/professional-updates", isAdmin, createProfessionalUpdate);
router.put("/professional-updates/:slug", isAdmin, updateProfessionalUpdate);
router.delete("/professional-updates/:slug", isAdmin, deleteProfessionalUpdate);

export default router;
