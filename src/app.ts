import express from "express";
import dotenv from "dotenv";
import router from "./routes/studentRoute.js";
import path, { dirname } from 'path';
import { fileURLToPath } from "url";
import { StudentRepository } from "./repositories/studentRepository.js";
import { StudentService } from "./services/studentService.js";
import { StudentController } from "./controllers/studentController.js";

const repository = new StudentRepository();
const service = new StudentService(repository);
const controller = StudentController(service);


const app = express();

dotenv.config();
const port = process.env.PORT ?? '8000';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const viewsPath = process.env.NODE_ENV === "production"
    ? path.join(__dirname, "views") // dist/views
    : path.join(__dirname, "../src/views"); // src/views during dev

app.set("views", viewsPath);

app.use(router);

app.use("/api", controller);

app.listen(port, () => {
    console.log(`server running on ${port} successfully`);
})