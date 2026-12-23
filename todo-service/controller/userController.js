// Contrôleur d'authentification : préfixe "/users" défini dans server.js
const express = require('express');
const router = express.Router();
const User = require('../model/user.js');

// POST /users/login : vérifier login + mot de passe et renvoyer le token
router.post('/login', async (req, res) => {
  try {
    const { login, password } = req.body || {};
    // On exige des chaînes : cela empêche d'injecter un objet de requête MongoDB
    if (typeof login !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'login et password sont obligatoires' });
    }
    const user = await User.findOne({ login, password });
    if (!user) {
      return res.status(401).json({ message: 'Login ou mot de passe incorrect' });  // 401 : non authentifié
    }
    res.json({ id: user.id, login: user.login, token: user.token });   // jamais le mot de passe
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
