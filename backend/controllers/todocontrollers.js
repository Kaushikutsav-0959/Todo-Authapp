import Todo from "../models/todo.js";

export const createTodo = async (req, res) => {
  try {
    const { text } = req.body;
    const todo = new Todo({
      text,
      user: req.user.id,
    });

    const savedTodo = await todo.save();
    res.status(201).json(savedTodo);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user.id });
    res.status(200).json(todos);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedTodo = await Todo.findOneAndUpdate(
      {
        _id: id,
        user: req.user.id,
      },
      req.body,
      { new: true }
    );

    res.status(200).json(updatedTodo);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const toggleTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findOne({
      _id: id,
      user: req.user.id,
    });

    if (!todo) {
      return res.status(404).json({ message: "To do not found." });
    }

    todo.completed = !todo.completed;
    const updatedTodo = await todo.save();

    res.status(200).json(updatedTodo);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    await Todo.findOneAndDelete({ _id: id, user: req.user.id });
    res.status(200).json({ message: `To do deleted.` });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
