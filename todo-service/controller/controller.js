// Contrôleur des tâches : une route par opération CRUD
// Les adresses sont relatives au préfixe "/todos" défini dans server.js
const express = require('express');
const router = express.Router();
const Todo = require('../model/model.js');

// READ : GET /todos  -> afficher tous les todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find();      // tous les documents
    res.json(todos);                      // 200 OK
  } catch (err) {
    res.status(500).json({ message: err.message });   // 500 : erreur serveur
  }
});

// READ : GET /todos/:id  -> afficher un todo à l'aide de son identifiant
router.get('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);  // req.params.id = partie :id de l'URL
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE : POST /todos/new  -> créer un nouveau todo
router.post('/new', async (req, res) => {
  const todo = new Todo({                 // req.body = le JSON envoyé par le client
    name: req.body.name,
    description: req.body.description,
    done: req.body.done,
    creation_date: req.body.creation_date,
    end_date: req.body.end_date
  });
  try {
    const newTodo = await todo.save();    // enregistre dans MongoDB
    res.status(201).json(newTodo);        // 201 : créé
  } catch (err) {
    res.status(400).json({ message: err.message });   // 400 : données invalides
  }
});

// DELETE : DELETE /todos/:id  -> supprimer un todo
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    await todo.deleteOne();
    res.json({ message: 'Todo deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE : PUT /todos/:id  -> modifier un todo
router.put('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    // ?? garde l'ancienne valeur seulement si la nouvelle est absente (null ou undefined).
    // Avec ||, envoyer done: false aurait été ignoré.
    todo.name = req.body.name ?? todo.name;
    todo.description = req.body.description ?? todo.description;
    todo.done = req.body.done ?? todo.done;
    todo.creation_date = req.body.creation_date ?? todo.creation_date;
    todo.end_date = req.body.end_date ?? todo.end_date;
    const updatedTodo = await todo.save();
    res.json(updatedTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;                  // importé dans server.js
