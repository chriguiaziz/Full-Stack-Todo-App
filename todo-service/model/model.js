// Modèle d'une tâche : le schéma décrit les champs, le modèle permet les opérations CRUD
const mongoose = require('mongoose');
const Counter = require('./counter.js');

const todoSchema = new mongoose.Schema({
     id: {
        type: Number          // numéro 1, 2, 3... rempli automatiquement (voir plus bas)
     },
     name: {
        type: String,
        required: true        // obligatoire, sinon erreur de validation
     },
     description: {
        type: String,
        required: true
     },
     done: {
        type: Boolean,
        default: false        // une nouvelle tâche n'est pas terminée
     },
     creation_date: {
        type: Date,
        default: Date.now     // date du jour (on passe la fonction, sans parenthèses)
     },
     end_date: {
        type: Date,           // date d'échéance
     }
});

// Hook exécuté avant chaque save(). Il faut "function" (et non =>) pour avoir this = le document
todoSchema.pre('save', async function () {
  if (!this.isNew) return;    // seulement à la création, pas à la modification
  const counter = await Counter.findByIdAndUpdate(
    'todoId',
    { $inc: { seq: 1 } },     // ajouter 1
    { returnDocument: 'after', upsert: true }  // renvoyer la nouvelle valeur, créer si absent
  );
  this.id = counter.seq;
});

// 'Todo' => collection "todos" dans MongoDB
const Todo = mongoose.model('Todo', todoSchema);
module.exports = Todo;
