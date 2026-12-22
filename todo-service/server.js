const express = require('express');
const app = express()
const port = 3000
const db = require('./db/db.js')
const todoRoutes = require('./controller/controller.js')
const bodyParser = require('body-parser');
const cors = require('cors');
app.use(cors());
app.use(bodyParser.json());
app.get('/', (req, res) => {
  res.send('Hellooo World!')
})
app.use("/todos", todoRoutes)
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
