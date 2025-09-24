import type { Student } from "../models/student.ts";
export declare class StudentRepository {
    private students;
    create(student: Student): Promise<Student>;
    findAll(): Promise<Student[]>;
    findById(id: string): Promise<Student | null>;
    update(id: string, updated: Partial<Student>): Promise<Student | null>;
    delete(id: string): Promise<boolean>;
}
//# sourceMappingURL=studentRepositories.d.ts.map