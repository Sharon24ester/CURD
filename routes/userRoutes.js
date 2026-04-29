const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// Reusable validation rules
const userValidation = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 2, max: 50 }).withMessage("Name must be 2-50 characters"),
  body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format")
    .normalizeEmail(),
  body("age")
    .optional()
    .isInt({ min: 0, max: 120 }).withMessage("Age must be between 0 and 120"),
];

router.get("/", getUsers);
router.get("/:id", getUser);
router.post("/", userValidation, createUser);
router.put("/:id", userValidation, updateUser);
router.delete("/:id", deleteUser);

module.exports = router;
