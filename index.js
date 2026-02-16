const express = require('express');
const bodyParser = require('body-parser');
const app = express();


const personnes = [
    {
        id: 1,
        prenom: "Alice",
        nom: "Cooper"
    },
    {
        id: 2,
        prenom: "Bob",
        nom: "Dylan"
    },
    {
        id: 3,
        prenom: "Charles",
        nom: "Aaaa"
    }
];

app.use(bodyParser.json());

app.get('/personnes', (req, res) => {
    res.json(personnes);
});

app.get('/personnes/:id', (req, res) => {
    const { id } = req.params;
    const personne = personnes.find(p => p.id == id);
    res.json(personne);
});

// Sachez qu'il est possible de l'écrire comme ceci, un peu "à la
// fonctionnelle" :
// app
//     .use(bodyParser.json())
//     .get('/', (req, res) => {
//         res.json(personnes);
//     })
//     .get('/:id', (req, res) => {
//         const { id } = req.params;
//         const personne = personnes.find(p => p.id == id);
//         res.json(personne);
//     });

// Attention, les app.get etc sont de la programmation événementielle,
// ils se basent sur une logique : "quand on a une requête sur telle URL,
// alors on fait ça."
// Une syntaxe fonctionnelle aurait été plutôt été :
// app.get('/:id')
//     .then((req, res) => ({
//         req: req,
//         res: res,
//         id: req.params.id
//     }))
//     .then(({ res, id }) => ({
//         res,
//         personne: personnes.find(p => p.id == id)
//     }))
//     .then(({res, personne}) => res.json(personne));


// Ce qui est certain, c'est que mélanger les différentes logiques
// programmatiques peut déranger les lecteurs/ices.

// Ici, une programmation plutôt impérative (et c'est ok) :
// app.get('/', (req, res) => {
//     const { limit, sortByDesc } = {
//         limit: 1,
//         sortByDesc: 'prenom',
//         ...req.query
//     };
//     const apresSortBy = personnes.sort((p1, p2) => p1[sortByDesc] >= p2[sortByDesc] ? 1 : -1);
//     const apresLimit = apresSortBy.slice(0, limit);
//     return res.json(apresLimit);
// });

// Ici, une programmation fonctionnelle, c'est ok aussi.
// Le problème, c'est quand une URL sur deux est faite en fonctionnelle,
// et le reste en impératif.
app.get('/', (req, res) => {
    // Je me sers de Promise.resolve pour avoir un "then" utilisable
    // En réalité, Promise ici n'est pas du tout utilisé pour de
    // l'asynchrone.

    // Je renvoie le limit et le sortByDesc de ma requête :
    // Ex: http://localhost:3000/?limit=1&sortByDesc=nom
    Promise.resolve(() => ({
        limit: 1,
        sortByDesc: 'prenom',
        ...req.query,
        res
    }))
    // Ensuite, je trie mes personnes en renvoyant la clé "results"
    .then(({ limit, sortByDesc, res }) => ({
        limit,
        res,
        results: personnes.sort((p1, p2) => p1[sortByDesc] >= p2[sortByDesc] ? 1 : -1)
    }))
    // Ensuite, je limite en renvoyant toujours results
    .then(({ limit, res, results }) => ({
        res,
        results: results.slice(0, limit)
    }))
    // Enfin, je renvoie le JSON en réponse
    .then(results => res.json(results));
});
app.listen(3000, () => console.log("Lancé sur le port 3000"));