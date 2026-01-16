import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken from "../utils/token.js";
import { sendOtpMail } from "../utils/mail.js";

export const SignUp = async (req, res) => {
  try {
    const { fullName, email, password, mobile, role } = req.body;

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User Already Exist!!" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password length should be atleast 6 characters" });
    }
    if (mobile.length < 10) {
      return res
        .status(400)
        .json({ message: "Mobile number must be at least 10 digits." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user = await User.create({
      fullName,
      email,
      role,
      mobile,
      password: hashedPassword,
    });

    const token = await genToken(user._id);
    res.cookie("token", token, {
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json(`signup error ${error}`);
  }
};

export const SignIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User Doesnot Found!!" });
    }

    const isPassMatch = await bcrypt.compare(password, user.password);

    if (!isPassMatch) {
      return res.status(400).json({ message: "Incorrect Password!!" });
    }

    const token = await genToken(user._id);
    res.cookie("token", token, {
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json(`SignIn error ${error}`);
  }
};

export const SignOut = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logout Successfully" });
  } catch (error) {
    return res.status(500).json(`sign out error ${error}`);
  }
};

export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User Doesnot Found!!" });
    }

    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    user.resetOtp = otp;
    user.otpExpires = Date.now() + 5 * 60 * 1000;
    user.isOtpVerified = false;
    await user.save();
    await sendOtpMail(email, otp);

    return res.status(200).json({ message: "otp send successfully!" });
  } catch (error) {
    return res.status(500).json(`Send Otp error ${error}`);
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });

    if (!user || user.resetOtp != otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "invalid/expired otp" });
    }

    user.isOtpVerified = true;

    user.resetOtp = undefined;
    user.otpExpires = undefined;

    await user.save();
    return res.status(200).json({ message: "otp verified  successfully!" });
  } catch (error) {
    return res.status(500).json(`verify otp error ${error}`);
  }
};


export const resetPassword = async (req,res) => {

  try {

    const {email,newPassword} = req.body

      const user = await User.findOne({ email });
        if (!user ||!user.isOtpVerified) {
          return res.status(400).json({ message: "otp verification required!!" });
        }
        
        const hashedPasssword =await bcrypt.hash(newPassword,10)

        user.password = hashedPasssword

        user.isOtpVerified = false
        await user.save()

        return res.status(200).json({message:"password reset successfully!!"})


    
  } catch (error) {
    return res.status(500).json(`reset password error ${error}`);

    
  }
  
}

export const googleAuth =async (req,res) => {

  try {

    const {fullName,email,mobile,role} =req.body

    let user = await User.findOne({email})

    if(!user){
      user = await User.create({
        fullName,email,mobile,role
      })
    }

     const token = await genToken(user._id);
     res.cookie("token", token, {
       secure: false,
       sameSite: "strict",
       maxAge: 7 * 24 * 60 * 60 * 1000,
       httpOnly: true,
     });

     return res.status(201).json(user);
    
  } catch (error) {
     return res.status(500).json(`googleauth error ${error}`);
    
  }
  
}
