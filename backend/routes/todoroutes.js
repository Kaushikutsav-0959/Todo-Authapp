import express from "express";
import protect from "../middlewares/authmiddleware.js";
import {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
} from "../controllers/todocontrollers.js";

const router = express.Router();

router.route("/").get(protect, getTodos).post(protect, createTodo);
router.route("/:id").put(protect, updateTodo).delete(protect, deleteTodo);

export default router;
