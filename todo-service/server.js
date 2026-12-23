// Point d'entrée du backend : on assemble les modules puis on lance le serveur
const express = require('express');               // framework web : routes et middlewares
const app = express()                             // création de l'application Express
const port = 3000                                 // port d'écoute (le proxy Angular vise ce port)
const db = require('./db/db.js')                  // importer ce fichier lance la connexion à MongoDB
const todoRoutes = require('./controller/controller.js')      // routes des tâches
const userRoutes = require('./controller/userController.js')  // route d'authentification
const bodyParser = require('body-parser');        // transforme le corps JSON en objet req.body
const cors = require('cors');                     // autorise les appels venant d'une autre origine

// Middlewares : exécutés dans l'ordre, AVANT les routes
app.use(cors());
app.use(bodyParser.json());                       // sans cette ligne, req.body est undefined

// Préfixes : une route '/' dans controller.js répond donc à l'adresse /todos
app.use("/todos", todoRoutes)
app.use("/users", userRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
