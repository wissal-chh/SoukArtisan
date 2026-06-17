const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true
    },
    password: {
      type: String,
      required: [true, 'Password is required']
    },
    role: {
      type: String,
      enum: ['client', 'artisan'],
      default: 'client'
    },
    phone: {
      type: String,
      trim: true
    },
    location: {
      type: String,
      trim: true
    },
    profession: {
      type: String,
      trim: true,
      default: ''
    },
    category: {
      type: String,
      trim: true,
      default: ''
    },
    experience: {
      type: String,
      trim: true,
      default: ''
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    projects: {
      type: Number,
      min: 0,
      default: 0
    },
    image: {
      type: String,
      trim: true,
      default: ''
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    bio: {
      type: String,
      trim: true,
      default: ''
    },
    skills: [
      {
        type: String,
        trim: true
      }
    ],
    services: [
      {
        type: String,
        trim: true
      }
    ],
    price: {
      type: String,
      trim: true,
      default: ''
    },
    zone: {
      type: String,
      trim: true,
      default: ''
    },
    reviews: [
      {
        author: {
          type: String,
          trim: true,
          default: ''
        },
        rating: {
          type: Number,
          min: 0,
          max: 5,
          default: 0
        },
        comment: {
          type: String,
          trim: true,
          default: ''
        }
      }
    ]
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('User', userSchema)
