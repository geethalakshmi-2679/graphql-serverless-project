import { getPool } from "../db";

export const handler = async () => {
  try {
    const pool = await getPool();

    const result = await pool.query(
      "SELECT id, name, email, role FROM employees ORDER BY id"
    );

    return {
      statusCode: 200,
      body: JSON.stringify(result.rows)
    };
  } catch (error) {
    console.error("Get employees failed:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Unable to retrieve employees"
      })
    };
  }
};
