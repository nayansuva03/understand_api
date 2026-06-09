const express = require('express');

const app = express();

app.use(express.json());

const notes = [];

// post method
app.post('/notes', (req, res) => {
    
    console.log(req.body);
    notes.push(req.body);
    console.log(notes);
    

    res.status(201).json({
        messge: "Note created sucessfully🥳."
    })
    
})

// get method
app.get('/notes', (req, res) => {
    res.status(200).json({
        message: "Notes fetched succesfully🥳.",
        notes: notes
    })
})

// delete method
app.delete('/notes/:index', (req, res) => {
    const index = req.params.index;

    delete notes[index];

    res.status(200).json({
        message:"Note deleted successfully🥳."
    })
})

// patch meethod
app.patch('/notes/:index', (req, res) => {
    const index = req.params.index;
    const title = req.body.title
    const disc = req.body.description;

    notes[index].title = title;
    notes[index].description = disc;

    res.status(200).json({
        message: "Note updated succesfully🥳."
    });
})

module.exports = app;