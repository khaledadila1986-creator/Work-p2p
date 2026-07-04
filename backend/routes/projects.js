const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// Get All Projects
router.get('/', async (req, res) => {
  try {
    const { category, minBudget, maxBudget, status, page = 1, limit = 20 } = req.query;

    let filter = {};

    if (category) filter.category = category;
    if (status) filter.status = status;

    if (minBudget || maxBudget) {
      filter.budget = {};
      if (minBudget) filter.budget.$gte = minBudget;
      if (maxBudget) filter.budget.$lte = maxBudget;
    }

    const projects = await Project.find(filter)
      .populate('clientId', 'name profileImage rating')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Project.countDocuments(filter);

    res.json({
      success: true,
      projects,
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

// Create Project
router.post('/', async (req, res) => {
  try {
    const { title, description, category, budget, currency, requiredSkills, deadline, clientId } =
      req.body;

    const project = new Project({
      title,
      description,
      category,
      budget,
      currency,
      requiredSkills,
      deadline,
      clientId,
    });

    await project.save();

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      project,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Project by ID
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('clientId', 'name profileImage rating')
      .populate('proposals');

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update Project
router.put('/:id', async (req, res) => {
  try {
    let project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const { title, description, budget, status, deadline } = req.body;

    if (title) project.title = title;
    if (description) project.description = description;
    if (budget) project.budget = budget;
    if (status) project.status = status;
    if (deadline) project.deadline = deadline;

    await project.save();

    res.json({
      success: true,
      message: 'Project updated successfully',
      project,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;