import { getPool } from "../db";

export const handler = async (event: any) => {
  try {
    const pool = await getPool();
    const body = JSON.parse(event.body || "{}");

    const result = await pool.query(
      `INSERT INTO employees (name, email, role)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, role`,
      [body.name, body.email, body.role]
    );

    return {
      statusCode: 201,
      body: JSON.stringify(result.rows[0])
    };
  } catch (error) {
    console.error("Add employee failed:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Unable to add employee"
      })
    };
  }
};
