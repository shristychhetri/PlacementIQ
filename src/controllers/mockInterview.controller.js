import connection from "../config/db.js"
export const scheduleMockInterview = async (req, res) => {
  const {student_id, 
    company_id,
   interview_date,
  interview_time} = req.body;

  if(!student_id || !company_id || !interview_date || !interview_time) {
    return res.status(400).json({
      message : "All the fields are required"
    })
  }
  const checkStudentExists  = "SELECT id FROM users WHERE id = ? AND role = 'student'";
  const checkCompanyExists = "SELECT id FROM companies WHERE id = ?";
  const checkStudentApplied = "SELECT id FROM applications WHERE student_id = ? AND company_id = ?";
  const checkMockInterviews = "SELECT id FROM mock_interviews WHERE student_id = ? AND company_id = ?";
  const scheduleMockInterviewQuery = `INSERT INTO mock_interviews(student_id, company_id, interview_date, interview_time)
  VALUES(?, ?, ? , ?);`


try {
  //student
  const[student] = await connection.execute(
    checkStudentExists,
    [student_id]
  );
  if(student.length === 0){
    return res.status(404).json({
      message : "Student not found"
    })
  }

  //company
  const[company] = await connection.execute(
    checkCompanyExists,
    [company_id]
  );
  if(company.length === 0){
     return res.status(404).json({
      message : "Company not found"
     })
  }

  //has the student applied
  const[application] = await connection.execute(
    checkStudentApplied,
    [student_id, company_id]
  );

  if(application.length === 0){
    return res.status(400).json({
      message : "Student has not applied for this company."
    });
  }

  //checking for already scheduled

  const [mockInterview] = await connection.execute(
    checkMockInterviews,
    [student_id, company_id],
  );

  if(mockInterview.length > 0){
    return res.status(409).json({
      message : "Mock interview already scheduled"
    })
  }
  await connection.execute(
    scheduleMockInterviewQuery,
    [student_id, company_id, interview_date, interview_time]
);

return res.status(201).json({
  message : "Mock interview scheduled successfully."
})

} catch (err) {
  console.error(err);
  return res.status(500).json({
    message: "Internal server error"
  })
  
}



}


//get all mockintervieews(coordinator)

export const getAllMockInterviews = async (req, res) => {
  const getAllMockInterviewsQuery = `SELECT
  users.name  AS student_name,
  companies.company_name,
  mock_interviews.interview_date,
mock_interviews.interview_time
FROM mock_interviews
JOIN users
   ON mock_interviews.student_id = users.id
   JOIN companies
   ON mock_interviews.company_id = companies.id
  `
  try {
    const [mockInterviews] = await connection.query(
      getAllMockInterviewsQuery
    );
    return res.status(200).json(mockInterviews);
  } catch (err) {

    console.error(err);
    return res.status(500).json({
      message : "Internal server error"
    });
    
  }
}

//get my mock interviews (student)

export const getMyMockInterviews = async (req, res) => {
   const studentId = req.user.id;
   const getMyMockInterviewsQUery = `SELECT 
   companies.company_name,
     mock_interviews.interview_date,
mock_interviews.interview_time
FROM mock_interviews
   JOIN companies
   ON mock_interviews.company_id = companies.id
   WHERE mock_interviews.student_id = ?
   `
  try {
    const [myInterviews] = await connection.execute(
      getMyMockInterviewsQUery,
      [studentId]
    );
    return res.status(200).json(myInterviews);
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message : "Internal server error"
    })
    
  }
}