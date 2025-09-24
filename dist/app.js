var _a;
import express from "express";
import dotenv from "dotenv";
import router from "./routes/studentRoute.js";
import path, { dirname } from 'path';
import { fileURLToPath } from "url";
import { StudentRepository } from "./repositories/studentRepository.js";
import { StudentService } from "./services/studentService.js";
import { StudentController } from "./controllers/studentController.js";
var repository = new StudentRepository();
var service = new StudentService(repository);
var controller = StudentController(service);
var app = express();
dotenv.config();
var port = (_a = process.env.PORT) !== null && _a !== void 0 ? _a : '8000';
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
var __filename = fileURLToPath(import.meta.url);
var __dirname = dirname(__filename);
var viewsPath = process.env.NODE_ENV === "production"
    ? path.join(__dirname, "views") // dist/views
    : path.join(__dirname, "../src/views"); // src/views during dev
app.set("views", viewsPath);
app.use(router);
app.use("/api", controller);
app.listen(port, function () {
    console.log("server running on ".concat(port, " successfully"));
});
//# sourceMappingURL=app.js.map