const express = require('express')
const User = require('../models/User')

const router = express.Router()

// Get all artisans, with optional category and search filters
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query
    const filter = { role: 'artisan' }

    if (category) {
      filter.category = category
    }

    if (search) {
      const regexp = new RegExp(search, 'i')
      filter.$or = [
        { name: regexp },
        { profession: regexp },
        { category: regexp }
      ]
    }

    const artisans = await User.find(filter).select('-password')
    res.json(artisans)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch artisans', details: error.message })
  }
})

// Get one artisan by ID
router.get('/:id', async (req, res) => {
  try {
    const artisan = await User.findOne({ _id: req.params.id, role: 'artisan' }).select('-password')
    if (!artisan) {
      return res.status(404).json({ error: 'Artisan not found' })
    }
    res.json(artisan)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch artisan', details: error.message })
  }
})

module.exports = router
