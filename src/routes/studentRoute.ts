import { Router, type Request, type Response } from "express";
import { StudentRepository } from "../repositories/studentRepository.js";
import { StudentService } from "../services/studentService.js";

const repo = new StudentRepository();
const service = new StudentService(repo);


const router = Router();

router.get("/", async (req: Request, res: Response) => {
    try {
        const students = await service.getStudents();
        res.render("student_home", { students });
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
});

router.get('/students/new', async (req: Request, res: Response) => {
    res.render('add_user');
})

router.post('/students/new', async (req: Request, res: Response) => {
    try {
        const data = req.body;
        const student = await service.createStudent(data);
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
})

router.get('/students/delete/:id', async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        if (id) {
            const success = await service.deleteStudent(id);
        }
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
})

router.get('/students/edit/:id', async (req: Request, res: Response) => {
    const id = req.params.id;
    if (id) {

        const student = await service.getStudent(id);
        res.render('edit_user', { student });
    }
})

router.post('/students/edit/:id', async (req, res) => {
    const success = await service.updateStudent(req.params.id, req.body);
    res.redirect('/');
})


export default router;
