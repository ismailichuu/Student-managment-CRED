import type { StudentRepository } from "../repositories/studentRepository.js";
import type { Student } from "../models/student.js";
import type { StudentRequest } from "../models/studentRequest.js";
import { v4 as uuidv4 } from "uuid";

export class StudentService {
    constructor(private repository: StudentRepository) {}

    async createStudent(data: StudentRequest): Promise<Student> {
        const student: Student = {
            id: uuidv4(),
            name: data.name,
            email: data.email,
            age: data.age
        };
        await this.repository.add(student);
        return student;
    }

    async getStudents(): Promise<Student[]> {
        return this.repository.getAll();
    }

    async getStudent(id: string): Promise<Student | undefined> {
        return this.repository.getById(id);
    }

    async updateStudent(id: string, data: StudentRequest): Promise<boolean> {
        const student: Student = { id, ...data };
        return this.repository.update(id, student);
    }

    async deleteStudent(id: string): Promise<boolean> {
        return this.repository.delete(id);
    }
}
