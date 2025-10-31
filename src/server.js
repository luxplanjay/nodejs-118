import express from "express";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

app.get("/healthcheck", (req, res) => {
  res.status(200).json({
    message: "Server is OK!",
  });
});

// GET /students > []
app.get("/students", (req, res) => {
  console.log("app.get at /students");
  res.status(200).json([]);
});

// GET /students/:studentId > {}
app.get("/students/:studentId", (req, res) => {
  const { studentId } = req.params;
  res.status(200).json({ id: studentId });
});

// POST /students {name:, age: } > {}
app.post("/students", (req, res) => {
  const newStudent = {
    id: Date.now(),
    onDuty: false,
    ...req.body,
  };
  res.status(201).json(newStudent);
});

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found!",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
