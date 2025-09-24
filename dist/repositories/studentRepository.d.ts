import type { Student } from "../models/student.js";
export declare class StudentRepository {
    private students;
    getAll(): Promise<Student[]>;
    getById(id: string): Promise<Student | undefined>;
    add(student: Student): Promise<void>;
    update(id: string, updated: Student): Promise<boolean>;
    delete(id: string): Promise<boolean>;
}
//# sourceMappingURL=studentRepository.d.ts.map