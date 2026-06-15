import express from "express";
import {
  getAllBlogs,
  getMyBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadBlogImage } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getAllBlogs);
router.get("/my-blogs", protect, getMyBlogs);
router.get("/:id", getBlogById);
router.post("/", protect, uploadBlogImage.single("image"), createBlog);
router.put("/:id", protect, uploadBlogImage.single("image"), updateBlog);
router.delete("/:id", protect, deleteBlog);

export default router;