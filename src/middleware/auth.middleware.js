import jwt from "jsonwebtoken"

export const authenticateUser = (req, res, next)=> {

  /* Extracts the Authorization header from the request.
- The frontend sends the JWT token through this header.*/

    const authHeader = req.headers.authorization

    if(!authHeader){
      return res.status(401).json({
       message : "Authorization header is missing"
      })
    }


/*- Checks whether the header starts with Bearer.
- If the format is incorrect, rejects the request.*/

  if(!authHeader.startsWith("Bearer ")){
    return res.status(401).json({
       message: "Invalid authorization format"
    })
  }


  /*- Whether the token is valid.
- Whether the token has expired.
- Whether it was signed using the correct secret key.
If valid, it returns the decoded payload containing information such as the user's ID and role.*/

    const token = authHeader.split(" ")[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      req.user = decoded;  // - Attaches decoded user information to the request.
-                          // Makes it accessible to the next middleware or controller.

    next();
    }
    catch(err) {
      console.log(err);
     return res.status(401).json({
      message: "Invalid or expired token"
     })
    }
    
    }

