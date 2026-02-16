// Partie pratique :

const express = require('express')
const bodyParser = require('body-parser')
const app = express()
const fs = require('fs')

app.use(bodyParser.json());

app.get('/personnes', (req, res) => {
  Promise.resolve (() => ({
    document: fs.readFileSync('/csv/personnes.csv').toString().split('\r\n'),
    columns: document[0].spit(','),
    res
  }))
  .then(({ document, columns, res }) => ({
      document,
      columns,
      res,
    }))
  .then(document => res.json(document))
})

app.get('/addresses', (req, res) => {
    res.json(personnes)
})
// Créer une application back (avec le framework Express ou équivalent) qui devra,
// sur la base de fichiers CSV, fournir une API JSON de lecture. Le but est de
// faire soi-même les convertisseurs de l'un à l'autre. Mais on va du CSV simple.
// Bonus : faire de l'ajout

app.listen(3000, () => console.log("Lancé sur le port 3000"))
