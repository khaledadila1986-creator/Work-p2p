const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get User Profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update User Profile
router.put('/:id', async (req, res) => {
  try {
    const { name, bio, skills, profileImage, location, phoneNumber } = req.body;

    let user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (name) user.name = name;
    if (bio) user.bio = bio;
    if (skills) user.skills = skills;
    if (profileImage) user.profileImage = profileImage;
    if (location) user.location = location;
    if (phoneNumber) user.phoneNumber = phoneNumber;

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All Freelancers
router.get('/', async (req, res) => {
  try {
    const { category, minRating, page = 1, limit = 20 } = req.query;

    let filter = { userType: 'freelancer', isActive: true };

    if (category) {
      filter.skills = { $in: [category] };
    }

    if (minRating) {
      filter.rating = { $gte: minRating };
    }

    const users = await User.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-password');

    const total = await User.countDocuments(filter);

    res.json({
      success: true,
      users,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;