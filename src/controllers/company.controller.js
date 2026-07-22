import connection from "../config/db.js";

export const createCompany = async(req, res) => {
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