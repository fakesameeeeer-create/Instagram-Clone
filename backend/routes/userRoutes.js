import express from "express";
import {
  getUserProfile,
  updateProfile,
  followUser,
  searchUsers,
  getSuggestedUsers,
} from "../controllers/userController.js";
import protect from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/search", protect, searchUsers);
router.get("/suggested", protect, getSuggestedUsers);
router.get("/:username", protect, getUserProfile);
router.put("/profile/me", protect, upload.single("avatar"), updateProfile);
router.post("/:id/follow", protect, followUser);

export default router;
