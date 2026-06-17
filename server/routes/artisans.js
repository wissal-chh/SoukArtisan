const express = require('express')
const User = require('../models/User')
const authenticate = require('../middleware/auth')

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
        { category: regexp },
        { description: regexp },
        { zone: regexp }
      ]
    }

    const artisans = await User.find(filter).select('-password').sort({ rating: -1 })
    res.json(artisans)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch artisans', details: error.message })
  }
})

// Update artisan profile (protected route)
router.put('/profile', authenticate, async (req, res) => {
  try {
    // Only allow artisans to update their profile
    if (req.user.role !== 'artisan') {
      return res.status(403).json({ error: 'Only artisans can update their profile' })
    }

    // Filter allowed fields to prevent overriding role, email, or password here
    const allowedUpdates = [
      'name', 'phone', 'location', 'profession', 'category', 
      'experience', 'image', 'description', 'bio', 'skills', 
      'services', 'price', 'zone'
    ]
    
    const updateData = {}
    Object.keys(req.body).forEach(key => {
      if (allowedUpdates.includes(key)) {
        updateData[key] = req.body[key]
      }
    })

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select('-password')

    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json(updatedUser)
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile', details: error.message })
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
