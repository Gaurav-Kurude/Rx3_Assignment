const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]); 
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

const { initializeDatabase } = require("./db/db.connection");
const studentRoutes = require("./routes/students.routes");
const teacherRoutes = require("./routes/teachers.routes")

app.use(express.json());
app.use(cors());

// Welcome route
app.get("/", (req, res) => {
  res.send("School Management App Backend is Running!");
});

// Student routes
app.use("/students", studentRoutes);
// Teacher routes
app.use("/teachers", teacherRoutes);

const PORT = process.env.PORT || 3000;

// Connect database and start server
const startServer = async () => {
  await initializeDatabase();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
