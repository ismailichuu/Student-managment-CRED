import type { Student } from "../models/student.js";

export class StudentRepository {
    private students: Student[] = [
         { id: '1', name: "Alice", email: "alice@example.com", age: 20 },
        { id: '2', name: "Bob", email: "bob@example.com", age: 22 },
    ];

    async getAll(): Promise<Student[]> {
        return this.students;
    }

    async getById(id: string): Promise<Student | undefined> {
        return this.students.find(s => s.id === id);
    }

    async add(student: Student): Promise<void> {
        this.students.push(student);
    }

    async update(id: string, updated: Student): Promise<boolean> {
        const index = this.students.findIndex(s => s.id === id);
        if (index === -1) return false;
        this.students[index] = updated;
        return true;
    }

    async delete(id: string): Promise<boolean> {
        const index = this.students.findIndex(s => s.id === id);
        if (index === -1) return false;
        this.students.splice(index, 1);
        return true;
    }
}
