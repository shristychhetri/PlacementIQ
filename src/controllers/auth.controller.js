import connection from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"


// regitering the user
export const registerUser = async(req, res) => {
  const{name, email, password, college}= req.body;
   const role = "student";
  //validating the user
  if(!name || !email || !password || !college){
    return res.status(400).json({
      message : "All the fields are required"
    })
  }
  //now checking the email

const checkEmail = "select *from users where email = ?";
try {
  const [result] = await connection.execute(
    checkEmail,
    [email]
);
    if(result.length > 0){
      return res.status(400).json({
        message : "User already registered"
      })
    }
    const hashedPassword = await bcrypt.hash(password,10);
   
const insertUser = "insert into users(name,email, password, college, role) values(?, ? , ?, ?,?)";
await connection.execute(
    insertUser,
    [name, email, hashedPassword, college, role]
);
   return res.status(201).json({
    message: "User registered succesfully"
   })
    
  }

 catch (error) {
  console.error(error);
  return res.status(500).json({
    message : "Internal server error"
  })
}
}


  //login User

  export const loginUser = async(req, res) => {
   const{email, password} = req. body;
    if(!email || !password) {
      return res.status(400).json({
        message : "Email and password are required"
      })
    }
   const findUserQuery = "SELECT *FROM users WHERE email = ?"

    try {
      const [result] = await connection.execute(
    findUserQuery,
    [email]
);

 if(result.length ===0){
          return res.status(401).json({
            message : "Invalid login credentials"
          })
        }

        const isPasswordMatch = await bcrypt.compare(
          
          password,
          result[0].password,
        );

        //if password doesn't match
        if(!isPasswordMatch){
          return res.status(401).json({
            message : "Invalid login credentials"
          })
        }
          
     // if it matches we are generating the jwt
     const token = jwt.sign(
      {
       id : result[0].id,
        role: result[0].role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h"
      }
     )
     
        return res.status(200).json({
      message : "Login successfully",
      token,
       user: {
        id: result[0].id,
        name: result[0].name,
        role: result[0].role
    }
     })
    } catch (error) {
      console.error(error);
      return res.status(500).json({
            message : "Internal server error"
          })
    }
  }

  



