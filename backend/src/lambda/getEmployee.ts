
import { pool } from "../db";

export const handler = async (event: any) => {
  try {
    const id = event.pathParameters?.id;

    if (!id) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Employee ID is required"
        })
      };
    }

    const result = await pool.query(
      "SELECT id, name, email, role FROM employees WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return {
        statusCode: 404,
        body: JSON.stringify({
          message: "Employee not found"
        })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify(result.rows[0])
    };
  } catch (error) {
    console.error("Get employee failed:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Unable to retrieve employee"
      })
    };
  }
};
