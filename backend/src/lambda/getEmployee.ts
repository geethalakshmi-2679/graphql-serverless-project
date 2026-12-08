import { getPool } from "../db";

export const handler = async (event: any) => {
  try {
    const pool = await getPool();
    const id = event.pathParameters?.id;

    const result = await pool.query(
      "SELECT id, name, email, role FROM employees WHERE id = $1",
      [id]
    );

    return {
      statusCode: 200,
      body: JSON.stringify(result.rows[0] || null)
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
