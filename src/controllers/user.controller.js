import connection from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export const registerUser = async(req, res) => {
  const{name, email, password, college}= req.body;
  if(!name || !email || !password || !college){
    return res.status(400).json({
      message : "All the fields are required"
    })
  }

const checkEmail = "select *from users where email = ?";

connection.query(
  checkEmail,
  [email],
  async (err, result) => {
    if(err){
      return res.status(500).json({
        message: "Internal database error"
      })
    }
    if(result.length > 0){
      return res.status(400).json({
        message : "User already registered"
      })
    }
    const hashedPassword = await bcrypt.hash(password,10);
const insertUser = "insert into users(name,email, password, college) values(?, ? , ?, ?)";
connection.query(
  insertUser,
  [name, email, hashedPassword, college],
  (err, result) => {
    if(err){
      return res.status(500).json({
        message: "Internal database error"
      })
    }

   return res.status(201).json({
    message: "User registered succesfully"
   })
    
  }
)


}
)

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

    connection.query(
      findUserQuery,
      [email],
     async (err, result) => {
        if(err){
          return res.status(500).json({
            message : "Internal server error"
          })
        }

        if(result.length ===0){
          return res.status(401).json({
            message : "Invalid login credentials"
          })
        }

        const isPasswordMatch = await bcrypt.compare(
          
          password,
          result[0].password,
        )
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


      }
    )
  }

  



