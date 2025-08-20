const Jukebox = require('../models/jukebox.js');
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// CREATE - POST - /tracks
router.post('/', async (req, res) => {
    try {
        const createdJukebox = await Jukebox.create(req.body);
        res.status(201).json(createdJukebox);
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
});
// // READ - GET - /tracks
router.get('/', async (req, res) => {
  try {
    const foundJukeboxes = await Jukebox.find();
    res.status(200).json(foundJukeboxes);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

// READ - GET - /tracks/:trackId
router.get('/:trackId', async (req, res) => {
  try {
    const foundJukebox = await Jukebox.findById(req.params.trackId);
    if (!foundJukebox) {
      res.status(404);
      throw new Error('Track not found.');
    }
    res.status(200).json(foundJukebox);
  } catch (err) {
    if (res.statusCode === 404) {
      res.json({ err: err.message });
    } else {
      // Add else statement to handle all other errors
      res.status(500).json({ err: err.message });
    }
  }
});

// DELETE - DELETE - /tracks/:trackId
router.delete('/:trackId', async (req, res) => {
  try {
    const deleteJukebox = await Jukebox.findByIdAndDelete(req.params.trackId);

    if(!deleteJukebox){
        res.status(404)
    throw new Error('Track not found')
    }

    res.status(200).json(deleteJukebox)
  } catch (err) {
    if(res.statusCode===404){
        res.json({err: err.message});
    } else {
        res.status(500).json({err: err.message})
    }
  }
});

// UPDATE - PUT - /tracks/:trackId
router.put('/:trackId', async (req, res) => {
  try {
    const updatedJukebox = await Jukebox.findByIdAndUpdate(req.params.trackId, req.body, {
      new: true,
    });
    if (!updatedJukebox) {
      res.status(404);
      throw new Error('Pet not found.');
    }
    res.status(200).json(updatedJukebox);
  } catch (err) {
    // Add code for errors
    if (res.statusCode === 404) {
      res.json({ err: err.message });
    } else {
      res.status(500).json({ err: err.message });
    }
  }
});

module.exports = router;
