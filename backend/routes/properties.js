const express = require('express');
const router = express.Router();

let properties = []; // Temporary storage; use DB in production

// POST /api/properties
router.post('/', (req, res) => {
  const { address, price, description, images } = req.body;
  const newProperty = { address, price, description, images };
  properties.push(newProperty); // Save to array
  res.status(201).json({ message: 'Property listed successfully' });
});

// GET /api/properties
router.get('/', (req, res) => {
  res.json(properties); // Return all listed properties
});

module.exports = router;