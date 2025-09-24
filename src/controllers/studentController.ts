import { Router } from "express";
import type { StudentService } from "../services/studentService.js";

export function StudentController(service: StudentService) {
    const router = Router();

    router.get("/students", async (req, res) => {
        const students = await service.getStudents();
        res.json(students);
    });

    router.get("/students/:id", async (req, res) => {
        const student = await service.getStudent(req.params.id);
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.json(student);
    });

    router.post("/students", async (req, res) => {
        const data = req.body;
        const student = await service.createStudent(data);
        res.status(201).json(student);
    });

    router.put("/students/:id", async (req, res) => {
        const success = await service.updateStudent(req.params.id, req.body);
        if (!success) return res.status(404).json({ message: "Student not found" });
        res.json({ message: "Student updated successfully" });
    });

    router.delete("/students/:id", async (req, res) => {
        const success = await service.deleteStudent(req.params.id);
        if (!success) return res.status(404).json({ message: "Student not found" });
        res.json({ message: "Student deleted successfully" });
    });

    return router;
}
