const express = require("express");
const router = express.Router();

const { createTodo, getAllTodos , getTodo, updateTodo, deleteTodo, markAsRead, toggleComplete} = require("../controllers/todoController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/create", createTodo);
router.get("/getAll", getAllTodos);
router.get("/getOne/:id", getTodo);
router.put("/updateTodo/:id", updateTodo);
router.delete("/deleteTodo/:id", deleteTodo);
router.patch("/:id/read", markAsRead); 
router.patch("/:id/complete", toggleComplete)

module.exports = router ;