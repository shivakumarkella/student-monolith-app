import { pool } from '../db/mysql';
import { Student } from '../models/student.model';
import { ResultSetHeader } from 'mysql2';

export class StudentService {
  async create(student: Student): Promise<Student> {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO students (name, email, phone) VALUES (?, ?, ?)`,
      [student.name, student.email, student.phone]
    );

    return {
      id: result.insertId,
      ...student
    };
  }

  async getAll(): Promise<Student[]> {
    const [rows] = await pool.query("SELECT * FROM students ORDER BY id DESC");
    return rows as Student[];
  }

  async update(id: number, payload: Partial<Student>): Promise<Student | null> {
  const fields = [];
  const values = [];

  if (payload.name) {
    fields.push("name = ?");
    values.push(payload.name);
  }
  if (payload.email) {
    fields.push("email = ?");
    values.push(payload.email);
  }
  if (payload.phone) {
    fields.push("phone = ?");
    values.push(payload.phone);
  }

  if (fields.length === 0) return null;

  values.push(id);

  const [result] = await pool.execute<ResultSetHeader>(
    `UPDATE students SET ${fields.join(", ")} WHERE id = ?`,
    values
  );

  if (result.affectedRows === 0) return null;

  const [rows] = await pool.execute(
    "SELECT * FROM students WHERE id = ?",
    [id]
  );

  const updatedStudent = (rows as Student[])[0];

  return updatedStudent || null;
}

async delete(id: number): Promise<boolean> {
  const [result] = await pool.execute<ResultSetHeader>(
    "DELETE FROM students WHERE id = ?",
    [id]
  );

  return result.affectedRows > 0;
}

}
