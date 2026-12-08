
import { getPool } from "./db";
import { PubSub } from "graphql-subscriptions";

const pubsub = new PubSub();
const EMPLOYEE_ADDED = "EMPLOYEE_ADDED";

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

      const pool = await getPool();
      const result = await pool.query(
        "SELECT id, name, email, role FROM employees ORDER BY id"
      );
      return result.rows;
    },

    employee: async (_: unknown, args: { id: string }) => {
      if (!useDatabase) {
        return employees.find((item) => item.id === args.id) || null;
      }

      const pool = await getPool();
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
      let employee;

      if (!useDatabase) {
        employee = { id: String(Date.now()), ...args };
        employees.push(employee);
      } else {
        const pool = await getPool();
        const result = await pool.query(
          `INSERT INTO employees (name, email, role)
           VALUES ($1, $2, $3)
           RETURNING id, name, email, role`,
          [args.name, args.email, args.role]
        );
        employee = result.rows[0];
      }

      await pubsub.publish(EMPLOYEE_ADDED, { employeeAdded: employee });
      return employee;
    },

    updateEmployee: async (
      _: unknown,
      args: { id: string; name: string }
    ) => {
      if (!useDatabase) {
        const employee = employees.find((item) => item.id === args.id);
        if (!employee) throw new Error("Employee not found");
        employee.name = args.name;
        return employee;
      }

      const pool = await getPool();
      const result = await pool.query(
        `UPDATE employees
         SET name = $2
         WHERE id = $1
         RETURNING id, name, email, role`,
        [args.id, args.name]
      );

      if (!result.rows[0]) throw new Error("Employee not found");
      return result.rows[0];
    }
  },

  Subscription: {
    employeeAdded: {
      subscribe: () => pubsub.asyncIterableIterator(EMPLOYEE_ADDED)
    }
  }
};
