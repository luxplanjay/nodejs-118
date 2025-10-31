import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use((req, res, next) => {
  console.log("Log time:", new Date());
  next();
});

app.use((req, res, next) => {
  console.log("Request URL:", req.url);
  next();
});

app.get("/get-error", (req, res) => {
  throw new Error("Test error!!!");
});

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

app.use((err, req, res, next) => {
  const isProd = process.env.NODE_ENV === "production";

  res.status(500).json({
    error: isProd ? "Oops, we had an error, sorry 😞" : err.message,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
