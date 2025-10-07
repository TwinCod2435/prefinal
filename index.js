const express = require("express"); //config & parameters
const app = express();
const port = 3005;
const db = require("./models");

const courseRouter = require("./routes/course")
const studentRouter = require("./routes/student")
const enrollmentRouter = require("./routes/enrollment")

app.use(express.json());

app.use("/api/students", studentRouter)
app.use("/api/courses", courseRouter)
app.use("/api/enrollments", enrollmentRouter)

//test
app.get("/", (req, res) => {
  res.send("Test success.");
});

//terminal
db.sequelize.sync().then(() => {
  app.listen(port, () =>
    console.log(`Server is on http://localhost:${port}`)
  );
});
