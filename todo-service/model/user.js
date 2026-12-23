// Modèle d'un utilisateur (collection "users")
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  id: Number,
  login: { type: String, required: true, unique: true },
  password: { type: String, required: true },  // TP seulement : en réel on stocke un hash (bcrypt)
  token: { type: String, required: true }      // en réel : un JWT généré à la connexion
});

module.exports = mongoose.model('User', userSchema);
