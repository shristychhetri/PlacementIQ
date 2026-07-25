import connection from "../config/db.js";


//APPLYING INTO THE COMPANY(APPLICATIONS)
//we can do this just the way we built our company controller there we used calllback here we are using async await modern node.j method
export const registerInterest = async (req, res) => {
    try {
  const {id : student_id} = req.user;
  const {company_id} = req.body;
  //cheking if company exitsts

  if (!company_id) {
    return res.status(400).json({
        message: "Company ID is required."
    });
}
  const checkCompanyExists = "SELECT id from companies WHERE  id= ?"
  const [companies] = await connection.execute(
    checkCompanyExists,
    [company_id]
);

if(companies.length === 0){
  return res.status(404).json({
    message : "Company not found"
  });
}

const registerInterestQuery = "INSERT INTO applications(student_id, company_id) VALUES(?,?)"

const[application] = await connection.execute(
  registerInterestQuery,
  [student_id, company_id]
)

return res.status(201).json({
      message: "Applied successfully"
    })

    } catch (err) {
     if(err.code === "ER_DUP_ENTRY"){
      return res.status(409).json({
        message: "Already applied to this company"
      })
     }

     console.error(err);
     return res.status(500).json({
      message :"Internal server error"
     })
    }

  }

   // Get all applications of the logged-in student

    export const getAppliedCompany = async (req, res) => {
      try {
        const {id : student_id} = req.user;
        const getAppliedCompanyQuery = `SELECT
          applications.id,
          companies.company_name,
           companies.job_role,
            companies.package,
            companies.job_location,
           companies.work_mode,
          companies.last_date_to_apply,
          applications.application_status,
        applications.applied_on
        FROM applications 
        INNER JOIN companies
         ON applications.company_id = companies.id
        WHERE applications.student_id = ?; `

        const [applications] = await connection.execute(
          getAppliedCompanyQuery,
          [student_id]
        )

       
          return res.status(200).json({
            message : "Applications fetched successfully",
            applications
          });
      } catch (error) {
        console.error(error);
        return res.status(500).json({
          message : "Internal server error"
        })
      }
    }

    //deleting application by id (only student can delete it's application)
    export const deleteApplicationById = async (req, res) => {
      try {
        const {id: student_id} = req.user;
        const {id : application_id} = req.params;

        const deleteApplicationByIdQuery = "DELETE FROM applications WHERE id = ? AND student_id = ?"

        const[deleteResult] = await connection.execute(
          deleteApplicationByIdQuery,
          [application_id, student_id]
        )
        if(deleteResult.affectedRows === 0){
          return res.status(404).json({
            message: "Application not found"
          })
        }
        return res.status(200).json({
          message : "Application deleted successfully"
        })
      } catch (err) {
        console.error(err);
        return res.status(500).json({
          message : "Internal server error"
        })
      }
    }

    //get applicants by company (only coordinator can view it)

    export const getApplicantsByCompany  = async (req, res) =>{
      try {
         const {companyId} = req.params
        const checkCompanyExists =  "SELECT id FROM companies WHERE  id = ?;"

  const [companies] = await connection.execute(
    checkCompanyExists,
    [companyId]
);

if(companies.length === 0){
  return res.status(404).json({
    message : "Company not found"
  });
}

        const getApplicantsByCompanyQuery= `SELECT
         applications.id,
         users.name,
        users.email,
         companies.company_name,
       companies.job_role,
         applications.application_status,
    applications.applied_on
         FROM applications

             INNER JOIN users
       ON applications.student_id = users.id

         INNER JOIN companies
       ON applications.company_id = companies.id

     WHERE applications.company_id = ?;`

     const [applicants] = await connection.execute(
      getApplicantsByCompanyQuery,
      [companyId]
     )

     return res.status(200).json({
      message : "Applicants fetched successfully",
      applicants
     })
      } catch (err) {
         console.error(err);
         return res.status(500).json({
          message : "Internal server error"
         })
      }
    }
    
    //updating the application status (coordinator)
    export const updateApplicationStatus = async (req, res) => {
      try {
        const {id :application_id} = req.params;
        const {application_status} = req.body;
        const validStatuses = [
         "Applied",
         "Under Review",
            "Shortlisted",
         "Selected",
         "Rejected"
        ];
        if(!validStatuses.includes(application_status)){
          return res.status(400).json({
            message : "Invalid application status"
          })
        }

        const updateApplicationStatusQuery = "UPDATE applications SET application_status = ?  WHERE id = ?"
        const  [updateResult] = await connection.execute(
          updateApplicationStatusQuery,
          [application_status, application_id]
        )
        if(updateResult.affectedRows === 0){
          return res.status(404).json({
            message : "Application not found"
          })
        }

        return res.status(200).json({
          message : "Application updated successfully"
        })
      } catch (error) {
        console.error(error);
        return res.status(500).json({
          message : "Internal server error"
        })
      }
    }