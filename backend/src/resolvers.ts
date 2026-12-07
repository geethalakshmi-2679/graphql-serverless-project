
import { pool } from "./db";

const useDatabase = process.env.USE_DATABASE === "true";

let employees = [
  { id: "1", name: "Geetha", email: "geetha@example.com", role: "DevOps Engineer" },
  { id: "2", name: "Rajesh", email: "rajesh@example.com", role: "Cloud Engineer" },
  { id: "3", name: "Lakshmi", email: "lakshmi@example.com", role: "Software Engineer" }
];

export const resolvers = {
  Query: {
    employees: async () => {
      if (!useDatabase) return employees;

      const result = await pool.query(
        "SELECT id, name, email, role FROM employees ORDER BY id"
      );
      return result.rows;
    },

    employee: async (_: unknown, args: { id: string }) => {
      if (!useDatabase) {
        return employees.find((item) => item.id === args.id) || null;
      }

      const result = await pool.query(
        "SELECT id, name, email, role FROM employees WHERE id = $1",
        [args.id]
      );
      return result.rows[0] || null;
    }
  },

  Mutation: {
    addEmployee: async (
      _: unknown,
      args: { name: string; email: string; role: string }
    ) => {
      if (!useDatabase) {
        const employee = { id: String(Date.now()), ...args };
        employees.push(employee);
        return employee;
      }

      const result = await pool.query(
        `INSERT INTO employees (name, email, role)
         VALUES ($1, $2, $3)
         RETURNING id, name, email, role`,
        [args.name, args.email, args.role]
      );

      return result.rows[0];
    }
  }
};
