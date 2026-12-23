// Compteur pour l'auto-incrément : un document par séquence, ex. { _id: 'todoId', seq: 3 }
// (mongoose-sequence, cité dans l'énoncé, ne fonctionne pas avec Mongoose 9)
const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema({
  _id: String,                       // nom de la séquence
  seq: { type: Number, default: 0 }  // dernier numéro attribué
});

module.exports = mongoose.model('Counter', counterSchema);
