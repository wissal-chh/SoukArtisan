const express = require('express')
const Item = require('../models/Item')
const authenticate = require('../middleware/auth')

const router = express.Router()

// Get all items (with optional artisan or category filter)
router.get('/', async (req, res) => {
  try {
    const { artisan, category } = req.query
    const filter = {}

    if (artisan) filter.artisan = artisan
    if (category) filter.category = category

    const items = await Item.find(filter)
      .populate('artisan', 'name profession rating')
      .sort({ createdAt: -1 })
      
    res.json(items)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch items', details: error.message })
  }
})

// Get single item by ID
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate('artisan', 'name profession rating')
    if (!item) {
      return res.status(404).json({ error: 'Item not found' })
    }
    res.json(item)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch item', details: error.message })
  }
})

// Create new item (Protected - Artisan only)
router.post('/', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'artisan') {
      return res.status(403).json({ error: 'Only artisans can create items' })
    }

    const item = new Item({
      name: req.body.name,
      description: req.body.description,
      category: req.body.category,
      price: req.body.price,
      image: req.body.image,
      artisan: req.user.id // Automatically assign to the logged-in artisan
    })
    
    await item.save()
    res.status(201).json(item)
  } catch (error) {
    res.status(400).json({ error: 'Failed to create item', details: error.message })
  }
})

// Update item (Protected - Owner only)
router.put('/:id', authenticate, async (req, res) => {
  try {
    // First find the item to check ownership
    const existingItem = await Item.findById(req.params.id)
    
    if (!existingItem) {
      return res.status(404).json({ error: 'Item not found' })
    }

    // Ensure the user owns the item
    if (existingItem.artisan.toString() !== req.user.id) {
      return res.status(403).json({ error: 'You can only update your own items' })
    }

    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { 
        name: req.body.name, 
        description: req.body.description,
        category: req.body.category,
        price: req.body.price,
        image: req.body.image
      },
      { new: true, runValidators: true }
    )
    res.json(item)
  } catch (error) {
    res.status(400).json({ error: 'Failed to update item', details: error.message })
  }
})

// Delete item (Protected - Owner only)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const existingItem = await Item.findById(req.params.id)
    
    if (!existingItem) {
      return res.status(404).json({ error: 'Item not found' })
    }

    if (existingItem.artisan.toString() !== req.user.id) {
      return res.status(403).json({ error: 'You can only delete your own items' })
    }

    const item = await Item.findByIdAndDelete(req.params.id)
    res.json({ message: 'Item deleted successfully', item })
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete item', details: error.message })
  }
})

module.exports = router
