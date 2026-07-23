import connection from "../config/db.js";


//creating company
export const createCompany = async (req, res) => {
  const{company_name , job_role,job_location, work_mode, eligibility_criteria,
        job_description, last_date_to_apply, } = req.body;
 const { package: salary_package} = req.body;
 


  const posted_by = req.user.id;

if(!company_name || !job_role || !salary_package || !job_location || !work_mode || !eligibility_criteria ||
        !job_description || !last_date_to_apply){
         return res.status(400).json({
          message : "All the fields are required"
         })
        }

const insertCompanies = `insert into companies(company_name , job_role, package , job_location, work_mode, eligibility_criteria
        ,job_description, last_date_to_apply, posted_by)values(?, ? ,?, ?, ? ,?, ? ,?,?)`




connection.query(
  insertCompanies,
  [company_name , job_role, salary_package, job_location, work_mode, eligibility_criteria
        ,job_description, last_date_to_apply, posted_by],
        (err, result)=>{
          if(err){
            console.log(err);
            return res.status(500).json({
              message: "Internal server error"
            })
          }
          return res.status(201).json({
            message:"Company created successfully"
          })
        }
)
}


//get all  companies
export const getCompanies = async (req, res)=> {
 const getCompaniesQuery =  `SELECT
        id,
        company_name,
        job_role,
        package,
        job_location,
        work_mode,
        last_date_to_apply
    FROM companies;
    `;
 connection.query(
  getCompaniesQuery,
  (err, results)=>{
    if(err){
      console.error(err);
      return res.status(500).json({
        message : "Internal database error"
      })
    }

    return res.status(200).json({
      message: "Companies fetched successfully",
      companies : results
    })
  }
 )
}


//get companies by id
export const getCompanyById = async (req, res) => {
  const{id} = req.params;

  const getCompanyByIdQuery = `SELECT
    id,
    company_name,
    job_role,
    package,
    job_description,
    eligibility_criteria,
    job_location,
    work_mode,
    last_date_to_apply
FROM companies
WHERE id = ?; `

connection.query(
  getCompanyByIdQuery,
  [id],
  (err, result)=>{
    if(err){
      console.error(err);

      return res.status(500).json({
          message: "Internal Server Error"
      })
    }
    if(result.length === 0){
      return res.status(404).json({
        message: "Company not found"
      })
    }

    return res.status(200).json({
      message : "Company fetched successfully",
      company : result[0]
    });
  }
)
}


//// Update an existing company by its ID
export const updateCompany = async (req, res) => {
  const {id} = req.params;
  const { company_name,
    job_role,
    package : salaryPackage,
    job_description,
    eligibility_criteria,
     job_location,   
    work_mode,
    last_date_to_apply} = req.body

    
  //updating the sql query
  const updateCompanyQuery = `UPDATE companies 
  SET company_name = ?,
   job_role = ? ,
   package = ?,
    job_description = ?,
    eligibility_criteria = ?,
     job_location = ?,   
    work_mode = ?,
    last_date_to_apply = ?
    WHERE id = ?;`

    connection.query(
      updateCompanyQuery,
      [company_name, job_role, salaryPackage, job_description, eligibility_criteria, job_location, work_mode, last_date_to_apply, id],
      (err, result)=>{
        if(err){
          console.error(err);
          return res.status(500).json({
            message : "Internal Server Error"
          })
        }
        if(result.affectedRows === 0){
          return res.status(404).json({
            message : "Company not found"
          })
        }
        return res.status(200).json({
          message : "Company updated successfully"
        })
      }
    )
}



//deleting the company by it's id
export const deleteCompany = async (req, res) => {
  const {id} = req.params

  const deleteCompanyByIdQuery = `DELETE FROM companies WHERE id = ?;`

  connection.query(
    deleteCompanyByIdQuery,
    [id],
    (err, result) => {
      if(err){
        console.error(err);
        return res.status(500).json({
          message : "Internal server error"
        })
      }
      if(result.affectedRows === 0){
        return res.status(404).json({
          message: "Company not found"
        })
      }
      return res.status(200).json({
        message : "Company deleted successfully"
      })
    }
  )
}