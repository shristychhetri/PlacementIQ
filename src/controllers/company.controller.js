import connection from "../config/db.js";


//creating company
export const createCompany = async (req, res) => {
  const{company_name , job_role,job_location, work_mode, eligibility_criteria,
        job_description, last_date_to_apply, } = req.body;
 const { package: salary_package} = req.body;
 
 //Here, you're extracting the package property from req.body and storing its value in a variable called salary_package.

 //Because package is a reserved keyword in JavaScript's strict mode, so using it as a variable name can cause problems.


  const posted_by = req.user.id;

if(!company_name || !job_role || !salary_package || !job_location || !work_mode || !eligibility_criteria ||
        !job_description || !last_date_to_apply){
         return res.status(400).json({
          message : "All the fields are required"
         })
        }
const insertCompanies = `insert into companies(company_name , job_role, package , job_location, work_mode, eligibility_criteria
        ,job_description, last_date_to_apply, posted_by)values(?, ? ,?, ?, ? ,?, ? ,?,?)`

try {
  await connection.execute(
    insertCompanies,
    [company_name , job_role, salary_package, job_location, work_mode, eligibility_criteria
        ,job_description, last_date_to_apply, posted_by]
  );
 return res.status(201).json({
            message:"Company created successfully"
          })
} catch (error) {
    console.log(error);
            return res.status(500).json({
              message: "Internal server error"
            })
}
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
  try {
    const[companies] = await connection.execute(
      getCompaniesQuery,
    );
     return res.status(200).json({
      message: "Companies fetched successfully",
      companies
    })
  } catch (err) {
      console.error(err);
      return res.status(500).json({
        message : "Internal database error"
      });
  }
 

   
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

try {
  const [result] = await connection.execute(
    getCompanyByIdQuery,
    [id]
  );
   if(result.length === 0){
      return res.status(404).json({
        message: "Company not found"
      })
    }
  return res.status(200).json({
      message : "Company fetched successfully",
      company : result[0]
    });
} catch (err) {
  console.error(err);

      return res.status(500).json({
          message: "Internal Server Error"
      })
}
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

    if (
    !company_name ||
    !job_role ||
    !salaryPackage ||
    !job_description ||
    !eligibility_criteria ||
    !job_location ||
    !work_mode ||
    !last_date_to_apply
) {
    return res.status(400).json({
        message: "All the fields are required"
    });
}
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
      
    try {
      const [result] = await connection.execute(
  updateCompanyQuery,
      [company_name, job_role, salaryPackage, job_description, eligibility_criteria, job_location, work_mode, last_date_to_apply, id],
);
  if(result.affectedRows === 0){
          return res.status(404).json({
            message : "Company not found"
          })
        }
        return res.status(200).json({
          message : "Company updated successfully"
        })
    } catch (err) {
      console.error(err);
          return res.status(500).json({
            message : "Internal Server Error"
          })
    }

    
          
        }


//deleting the company by it's id
export const deleteCompany = async (req, res) => {
  const {id} = req.params

  const deleteCompanyByIdQuery = `DELETE FROM companies WHERE id = ?;`

  try {
    const [result] = await connection.execute(
   deleteCompanyByIdQuery,
    [id],
    );
    if(result.affectedRows === 0){
        return res.status(404).json({
          message: "Company not found"
        })
      }
       return res.status(200).json({
        message : "Company deleted successfully"
      })
  } catch (err) {
    console.error(err);
        return res.status(500).json({
          message : "Internal server error"
        })
  }
}