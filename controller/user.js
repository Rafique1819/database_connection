import {User} from "../models/user.js";

export const register = async(req,res)=>{
  try {
    const {fullName,email,password} =req.body;
    if(!fullName || !email || !password){
      return res.status(403).json({
        success:true,
        message:"All fields are required"
      })
    } const user = await User.findOne(email);
    if(user){
      return res.status(403).json({
        success:true,
        message:"Email is already used"
      })
    } await User.create({
      fullName,
      email,
      password
    }); return res.status(202).json({
      success:true,
      message:"Account is created"
    })
  } catch (error) {
    console.log(error);
    
  }
}