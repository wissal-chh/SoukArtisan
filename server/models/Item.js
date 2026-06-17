const mongoose = require('mongoose')

// Define Item schema
const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters']
    },
    artisan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    category: {
      type: String,
      trim: true
    },
    price: {
      type: Number,
      min: 0
    },
    image: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true // Automatically adds createdAt and updatedAt
  }
)

// Create and export Item model
module.exports = mongoose.model('Item', itemSchema)
