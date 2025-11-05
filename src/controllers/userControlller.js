import db from "../config/db.js";

export const getProfile = (req, res) => {
  try {
    const userId = req.user.id;

    if (!userId) {
      return res.status(400).json({ message: "User ID not found" });
    }

    db.query(
      "SELECT id, name, email FROM users WHERE id = ?",
      [userId],
      (err, results) => {
        if (err) {
          return res.status(500).json({ message: "Database error" });
        } else if (!results || results.length === 0) {
          return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({
          user: results[0],
        });
      }
    );
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
