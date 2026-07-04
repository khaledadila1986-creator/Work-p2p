const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a project title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a project description'],
    },
    category: {
      type: String,
      enum: [
        'writing',
        'design',
        'programming',
        'advertising',
        'video',
        'social-media',
        'seo',
        'data-analysis',
        'translation',
        'other',
      ],
      required: true,
    },
    budget: {
      type: Number,
      required: [true, 'Please provide a budget'],
    },
    currency: {
      type: String,
      enum: ['USD', 'BTC', 'ETH', 'USDT'],
      default: 'USD',
    },
    requiredSkills: [String],
    status: {
      type: String,
      enum: ['open', 'in-progress', 'completed', 'cancelled'],
      default: 'open',
    },
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    deadline: {
      type: Date,
      required: true,
    },
    proposals: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Proposal',
      },
    ],
    attachments: [
      {
        filename: String,
        url: String,
      },
    ],
    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);