import { Router } from "express";
import { celebrate } from "celebrate";
import {
  createStudent,
  deleteStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
} from "../controllers/studentsController.js";
import {
  createStudentSchema,
  getStudentsSchema,
  studentIdParamSchema,
  updateStudentSchema,
} from "../validations/studentsValidation.js";
import { authenticate } from "../middleware/authenticate.js";

const router = Router();

router.use("/students", authenticate);

// GET /students > authenticate ✅ > celebrate(getStudentsSchema) > getAllStudents
// GET /students > authenticate ❌ > ERORRHANDLER

router.get("/students", celebrate(getStudentsSchema), getAllStudents);
router.get(
  "/students/:studentId",
  celebrate(studentIdParamSchema),
  getStudentById
);
router.post("/students", celebrate(createStudentSchema), createStudent);
router.delete(
  "/students/:studentId",
  celebrate(studentIdParamSchema),
  deleteStudent
);
router.patch(
  "/students/:studentId",
  celebrate(updateStudentSchema),
  updateStudent
);

export default router;
