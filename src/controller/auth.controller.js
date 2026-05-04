export async function registerUser(req, res, next) {
  try {
    // console.log(req.body);
    return res.json({ message: "User registered successfully!" });
  } catch (err) {
    err.status = 400;
    next(err);
  }
}
