const express = require("express");
const cookieParser = require("cookie-parser");
const usersRouter = require("./routes/users");

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/users", usersRouter);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
