export const isCoordinator = (req, res, next) =>{
 

 if( req.user.role !== "coordinator"){
  return res.status(403).json({
    message: "Invalid access"
  })
 }
 next();
}


export const isStudent =  (req, res, next) => {
  if(req.user.role !== "student"){
    return res.status(403).json({
      message : "Only students can access this resource."
    })
  }
  next();
}