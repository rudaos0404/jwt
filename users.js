const express = require("express");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const router = express.Router();

// 로그인 가정
router.post("/login", (req, res) => {
  const loginUser = { email: "test@test.com", name: "이경민" };

  const token = jwt.sign(
    {
      email: loginUser.email,
      name: loginUser.name,
    },
    process.env.PRIVATE_KEY,
    {
      expiresIn: "30m",   
      issuer: "min",    
    }
  );

  // 쿠키에 토큰 저장
  res.cookie("token", token, {
    httpOnly: true, 
  });

  res.status(200).json({ message: "로그인 성공", token });
});

module.exports = router;
