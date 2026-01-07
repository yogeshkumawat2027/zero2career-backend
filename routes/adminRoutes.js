import { registerAdmin, loginAdmin, getAllAdmins, deleteAdmin, getCurrentAdmin } from "../controllers/adminController.js";
import { isAdmin } from "../middleware/authMiddleware.js";
import { Router } from "express";

const router = Router();

// Public routes
router.post("/admin-register", registerAdmin);
router.post("/admin-login", loginAdmin);

// Protected routes (require admin auth)
router.get("/admins", isAdmin, getAllAdmins);
router.get("/admin/me", isAdmin, getCurrentAdmin);
router.delete("/admins/:id", isAdmin, deleteAdmin);

export default router;

