import express from "express";

const router = express.Router();
const EMAIL = "shivanshu0887.be23@chitkara.edu.in";

router.get("/", (req, res) => {
  res.json({
    is_success: true,
    official_email: EMAIL,
  });
});

export default router;