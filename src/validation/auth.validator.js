import { body, validationResult } from "express-validator";

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    return next();
  }

  res.status(400).json({
    errors: errors.array(),
  });
};

export const registerValidation = [
  body("username").isString().withMessage("Username should be string!"),
  body("email").isEmail().withMessage("Email should be valid email address!"),
  //   body("password").isStrongPassword().withMessage("Too weak password!"),
  body("password")
    .isLength({ min: 6, max: 12 })
    .withMessage("Password should be min 6 and max 12 characters!"),
  //   body("userId").isMongoId().withMessage("Please provide a valid id"),
  validate,
];
