const Property = require('../models/Property');

// Get tenant's favorite properties (dummy data for now)
exports.getFavorites = async (req, res) => {
  try {
    if (req.user.role !== 'tenant') {
      return res.status(403).json({ message: 'Access denied' });
    }

    // For now, return some dummy favorite properties
    // In a real app, you'd have a separate Favorite model
    const favorites = await Property.find({ status: 'active' }).limit(5);
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get recommended properties (dummy data)
exports.getRecommended = async (req, res) => {
  try {
    if (req.user.role !== 'tenant') {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Return some active properties as recommendations
    const recommended = await Property.find({ status: 'active' }).limit(6);
    res.json(recommended);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all available properties for browsing
exports.getAvailableProperties = async (req, res) => {
  try {
    if (req.user.role !== 'tenant') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const properties = await Property.find({ status: 'active' });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};