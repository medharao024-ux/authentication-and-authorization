const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  getAllUsers,
  deleteUser,
  getMyProfile,
  updateMyProfile,
  getUserById,
} = require('../controllers/userController');

// ─── Student + Admin routes (any authenticated user) ──────────────────────────

// GET  /api/users/profile  → view own profile
router.get('/profile', protect, getMyProfile);

// PUT  /api/users/profile  → update own profile
router.put('/profile', protect, updateMyProfile);

// ─── Admin-only routes ────────────────────────────────────────────────────────

// GET    /api/users        → get all users
router.get('/', protect, authorize('admin'), getAllUsers);

// GET    /api/users/:id    → get any user by ID
router.get('/:id', protect, authorize('admin'), getUserById);

// DELETE /api/users/:id   → delete any user
router.delete('/:id', protect, authorize('admin'), deleteUser);

module.exports = router;
