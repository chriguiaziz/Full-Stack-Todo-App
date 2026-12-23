// Connexion à la base MongoDB "tododb" avec Mongoose
const mongoose = require('mongoose');
const User = require('../model/user.js');

// connect() retourne une Promise : then() si succès, catch() si échec
const db = mongoose.connect('mongodb://localhost:27017/tododb')
.then(async () => {
  console.log('Connected to MongoDB');
  // Au premier lancement, on crée l'utilisateur donné en exemple dans l'énoncé
  if (await User.countDocuments() === 0) {
    await User.create({ id: 1, login: 'mail@gmail.com', password: 'bingo', token: 'ffo33dde' });
    console.log('Utilisateur de test créé : mail@gmail.com / bingo');
  }
})
.catch((err) => {
  console.error('Error connecting to MongoDB:', err);
});
