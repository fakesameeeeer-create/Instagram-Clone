import express from "express";
import {
  createPost,
  getFeed,
  getExplorePosts,
  getPostById,
  deletePost,
  toggleLike,
  addComment,
  deleteComment,
} from "../controllers/postController.js";
import protect from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/feed", protect, getFeed);
router.get("/explore", protect, getExplorePosts);
router.post("/", protect, upload.single("image"), createPost);
router.get("/:id", protect, getPostById);
router.delete("/:id", protect, deletePost);
router.post("/:id/like", protect, toggleLike);
router.post("/:id/comments", protect, addComment);
router.delete("/comments/:commentId", protect, deleteComment);

export default router;
