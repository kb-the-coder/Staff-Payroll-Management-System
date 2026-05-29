import jwt from "jsonwebtoken";
import { User } from "../Models/UserModel.js";
import bcrypt from 'bcryptjs'


export const Register = async(req,res)=>{
    try {
        const {name,email,password} = req.body;
        const user = await User.findOne({email})
        if(user){
            return res.json({success:false,message:"Email Already Exist"})
        }

        const hashPass = await bcrypt.hash(password,10)

        await User.create({ name, email, password:hashPass });

        return res.json({success:true,message:"Account Create Successfull"})

    } catch (error) {
        res.json({ success: false, message: error.message});
    }
}

export const Login = async(req,res)=>{
        try {
          const { email, password } = req.body;
          const user = await User.findOne({ email });
          if (!user) {
            return res.json({ success: false, message: "Email Not Exist" });
          }

          const isMacth = await bcrypt.compare(password, user.password);
          if(!isMacth){
            return res.json({ success: false, message: "Incorrect Password" });
          }

          const key = process.env.JWT_SECRET;
          const token = await jwt.sign({id:user._id},key,{expiresIn:"7d"})

          return res.json({
            success: true,
            message: "Login Successfull",
            user,
            token
          });
        } catch (error) {
          res.json({ success: false, message: error.message });
        }
}


export const verifyUser = async(req,res)=>{
    try {
        const user = req.user
        if(!user){
            return res.json({success:false,message:"User Not Found"})
        }

        return res.json({success:true,user})
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}