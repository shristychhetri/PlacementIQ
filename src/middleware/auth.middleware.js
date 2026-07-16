

const isLogged = false;

const auth = function(req, res, next){
  if(isLogged === false){
    res.send("please register first then log in");
  }
  else{
     next();
  }
 
}

export default auth;