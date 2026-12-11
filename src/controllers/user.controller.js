import connection from "../config/db.js";

export const getStudentProfile = async(req, res) => {

  const studentId = req.user.id;

  const getStudentProfileQuery = `SELECT
  name,
  email,
  college 
  FROM users
  WHERE id = ?`

  try {
    const [result] = await connection.execute(
      getStudentProfileQuery,
      [studentId]
    );
  if (result.length === 0){
    return res.status(404).json({
      message : "User not found"
    });
  }
    return res.status(200).json(result[0]);
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal server error"
    })
  }
}

