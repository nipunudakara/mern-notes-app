const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// GET all notes
router.get("/", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// POST new note
router.post("/", async (req, res) => {
  const newNote = new Note({
    text: req.body.text
  });

  const savedNote = await newNote.save();
  res.json(savedNote);
});

module.exports = router;