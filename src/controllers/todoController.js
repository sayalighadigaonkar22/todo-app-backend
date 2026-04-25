const Todo = require("../models/todo");

const createTodo = async (req, res) => {
    try{
        const { title, description, priority, dueDate } = req.body;

        if(!title){
            return res.status(400).json({ message: "Title is required "});
        }

        const todo = await Todo.create({
            user: req.user._id,
            title,
            description,
            priority,
            dueDate,
        });

        res.status(201).json({ message: "Todo created successfully ", todo})
    }
    catch (error){
        res.status(500).json({ message: error.message });
    };
};

const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ count: todos.length, todos });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTodo = async(req, res) =>{
    try{
        const todo = await Todo.findById(req.params.id);
        if (!todo)
            return res.status(404).json({ message: "Todo not found "})

        if (todo.user.toString() !== req.user._id.toString())
            return res.status(403).json({ message: "Not authorized to access this todo"});

        res.status(200).json({ todo });

    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
}

// const updateTodo = async (req, res) =>{
//     try{
//         let todo = await Todo.findById(req.params.id);

//         if (!todo)
//             return res.status(404).json({ message: "Todo not found" });

//         if (todo.user.toString() !== req.user.id.toString())
//             return res.status(403).json({ message: "Not authorized to update this todo" });

//         const { title, description , priority, dueDate, isCompleted } = req.body;

//         todo = await Todo.findByIdAndUpdate(
//             req.params.id,
//             { title, description , priority, dueDate, isCompleted },
//             { new: true, runValidators: true }
//         );

//         res.status(200).json({ message: "Todo updated successfully", todo});
//     }
//     catch(error){
//         res.status(500).json({ message: error.message });

//     }
// }

// PUT /api/todos/:id
const updateTodo = async (req, res) => {
  try {
    let todo = await Todo.findById(req.params.id);

    if (!todo)
      return res.status(404).json({ message: "Todo not found" });

    if (todo.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized to update this todo" });

    // Only pick fields that were actually sent in the request
    const updates = {};

    if (req.body.title       !== undefined) updates.title       = req.body.title;
    if (req.body.description !== undefined) updates.description = req.body.description;
    if (req.body.priority    !== undefined) updates.priority    = req.body.priority;
    if (req.body.isCompleted !== undefined) updates.isCompleted = req.body.isCompleted;

    // dueDate — handle null too (user might want to clear it)
    if (req.body.dueDate !== undefined) {
      updates.dueDate = req.body.dueDate ? new Date(req.body.dueDate) : null;
    }

    todo = await Todo.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    res.status(200).json({ message: "Todo updated successfully", todo });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTodo = async (req, res) =>{
  try{
    const todo = await Todo.findById(req.params.id);

    if (!todo)
      return res.status(404).json({ message: "Todo not found"});

    if (todo.user.toString() !== req.user.id.toString())
      return res.status(403).json({ message:"Not Authorized to delete this todo"})

    await todo.deleteOne();
    res.status(200).json({ message:"Todo deleted successfully"});
  }
  catch(error){
    res.status(500).json({ message: error.message });
  }
}

// PATCH /api/todos/:id/read
const markAsRead = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo)
      return res.status(404).json({ message: "Todo not found" });

    if (todo.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    todo.isRead = true;
    await todo.save();

    res.status(200).json({ message: "Todo marked as read", todo });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const toggleComplete = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo)
      return res.status(404).json({ message: "Todo not found" });

    if (todo.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    todo.isCompleted = !todo.isCompleted; // flip it
    await todo.save();

    res.status(200).json({
      message: `Todo marked as ${todo.isCompleted ? "completed" : "incomplete"}`,
      todo,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createTodo , getAllTodos , getTodo, updateTodo, deleteTodo, markAsRead, toggleComplete};