import express from "express";
import protect from "../middlewares/authmiddleware.js";
import {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
  toggleTodo,
} from "../controllers/todocontrollers.js";

const router = express.Router();

router.route("/").get(protect, getTodos).post(protect, createTodo);
router.route("/:id").put(protect, updateTodo).delete(protect, deleteTodo);
router.patch("/:id/toggle", protect, toggleTodo);
export default router;
