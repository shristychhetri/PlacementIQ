import connection from "../config/db.js";


/*COALESCE ensures that if the sum is NULL, the result becomes 0.
COALESCE is an SQL function that returns the first non-NULL value from the given expressions.

Simply: It replaces NULL with a default value.

Example:

COALESCE(NULL, 0)  -- Returns 0
COALESCE(5, 0)     -- Returns 5*/

// student dashboard

export const studentDashboard = async (req, res) => {
  const {id : student_id} = req.user;
 
  const studentDashboardQuery = `
  SELECT
    (SELECT COUNT(*) FROM companies) AS totalCompanies,

    COUNT(*) AS appliedCompanies,

    

    COALESCE(
        SUM(CASE
            WHEN application_status = 'Under Review' THEN 1
            ELSE 0
        END), 0
    ) AS underReview,

    COALESCE(
        SUM(CASE
            WHEN application_status = 'Shortlisted' THEN 1
            ELSE 0
        END), 0
    ) AS shortlisted,

    COALESCE(
        SUM(CASE
            WHEN application_status = 'Selected' THEN 1
            ELSE 0
        END), 0
    ) AS selected,

    COALESCE(
        SUM(CASE
            WHEN application_status = 'Rejected' THEN 1
            ELSE 0
        END), 0
    ) AS rejected

FROM applications
WHERE student_id = ?;`

   
  try {
    const [rows] = await connection.execute(
      studentDashboardQuery,
      [student_id]
    );
    const dashboard = {
      ...rows[0],
      totalCompanies: Number(rows[0].totalCompanies),
      appliedCompanies: Number(rows[0].appliedCompanies),
      underReview: Number(rows[0].underReview),
      shortlisted: Number(rows[0].shortlisted),
      selected: Number(rows[0].selected),
      rejected: Number(rows[0].rejected),
    };

    return res.status(200).json(dashboard);
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message : "Internal server error"
    })
    
  }
}


// cooridinator dashboard

export const coordinatorDashboard = async(req, res) => {
    
  const coordinatorDashboardQuery = `
  SELECT
    (SELECT COUNT(*) FROM users WHERE role = 'student') AS totalStudents,

    (SELECT COUNT(*) FROM companies) AS totalCompanies,

    COUNT(*) AS totalApplications,

    COALESCE(
        SUM(CASE WHEN application_status = 'Under Review' THEN 1 ELSE 0 END),
        0
    ) AS underReview,

    COALESCE(
        SUM(CASE WHEN application_status = 'Shortlisted' THEN 1 ELSE 0 END),
        0
    ) AS shortlisted,

    COALESCE(
        SUM(CASE WHEN application_status = 'Selected' THEN 1 ELSE 0 END),
        0
    ) AS selected,

    COALESCE(
        SUM(CASE WHEN application_status = 'Rejected' THEN 1 ELSE 0 END),
        0
    ) AS rejected

FROM applications;`

try {
  const [rows] = await connection.query(
    coordinatorDashboardQuery
  );
  const dashboard = {
    ...rows[0],
    totalStudents: Number(rows[0].totalStudents),
    totalCompanies: Number(rows[0].totalCompanies),
    totalApplications: Number(rows[0].totalApplications),
    underReview: Number(rows[0].underReview),
    shortlisted: Number(rows[0].shortlisted),
    selected: Number(rows[0].selected),
    rejected: Number(rows[0].rejected),
};
 return res.status(200).json(dashboard);
} catch (err) {
  console.error(err);
  return res.status(500).json({
    message : "Internal server error"
  })
}
}