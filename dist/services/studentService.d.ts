import type { StudentRepository } from "../repositories/studentRepository.js";
import type { Student } from "../models/student.js";
import type { StudentRequest } from "../models/studentRequest.js";
export declare class StudentService {
    private repository;
    constructor(repository: StudentRepository);
    createStudent(data: StudentRequest): Promise<Student>;
    getStudents(): Promise<Student[]>;
    getStudent(id: string): Promise<Student | undefined>;
    updateStudent(id: string, data: StudentRequest): Promise<boolean>;
    deleteStudent(id: string): Promise<boolean>;
}
//# sourceMappingURL=studentService.d.ts.map