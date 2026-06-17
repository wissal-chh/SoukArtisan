const express = require('express')
const Item = require('../models/Item')

const router = express.Router()

// Get all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 })
    res.json(items)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch items', details: error.message })
  }
})

// Get single item by ID
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id)
    if (!item) {
      return res.status(404).json({ error: 'Item not found' })
    }
    res.json(item)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch item', details: error.message })
  }
})

// Create new item
router.post('/', async (req, res) => {
  try {
    const item = new Item({
      name: req.body.name,
      description: req.body.description
    })
    await item.save()
    res.status(201).json(item)
  } catch (error) {
    res.status(400).json({ error: 'Failed to create item', details: error.message })
  }
})

// Update item
router.put('/:id', async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name, description: req.body.description },
      { new: true, runValidators: true }
    )
    if (!item) {
      return res.status(404).json({ error: 'Item not found' })
    }
    res.json(item)
  } catch (error) {
    res.status(400).json({ error: 'Failed to update item', details: error.message })
  }
})

// Delete item
router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id)
    if (!item) {
      return res.status(404).json({ error: 'Item not found' })
    }
    res.json({ message: 'Item deleted successfully', item })
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete item', details: error.message })
  }
})

module.exports = router
