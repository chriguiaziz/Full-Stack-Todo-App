const express = require('express');
const router = express.Router();
const Todo = require('../model/model.js');
// Afficher tous les todos 
router.get('/todos', async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
//créer un nouveau todo
router.post('/todos/new', async (req, res) => {
  const todo = new Todo({
    name: req.body.name,
    description: req.body.description,
    done: req.body.done,
    creation_date: req.body.creation_date,
    end_date: req.body.end_date
  });
  try {
    const newTodo = await todo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
router.use(express.json());
module.exports = router;