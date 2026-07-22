export const isCoordinator = (req, res, next) =>{
 

 if( req.user.role !== "coordinator"){
  return res.status(403).json({
    message: "Invalid access"
  })
 }
 next();
}