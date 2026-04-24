const jwt= require('jsonwebtoken')

const adminMiddleware=(req,res,next)=>{


    console.log("inside admin middle ware");

    // get token
     const token = req.headers.authorization.split(" ")[1]

      if(token){
             // verify token
             try{
                 const jwtResponse = jwt.verify(token,process.env.jwtSecret)
                 console.log(jwtResponse);
                 req.payload=jwtResponse.userMail
                 const role = jwtResponse.role
                 if(role=="admin"){

                 next()
                 }else{
                     res.status(401).json(" Admin Authorisation failed !!")
                 }
                 
     
             }catch(err){
                console.log(err);
                
                 res.status(401).json("Authorisation failed !!! Invalid Token.")
             }
         }else{
              res.status(401).json("Authorisation failed !!! Please provide Token.")
         }

    
}

module.exports=adminMiddleware