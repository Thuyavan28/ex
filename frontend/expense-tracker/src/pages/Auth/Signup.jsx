import React, { useState, useContext } from "react";

import { validateEmail } from "../../utils/helper";
import Input from "../../components/input/Input";
import Authlayout from "../../components/Authlayout/Authlayout";
import { Link, useNavigate } from "react-router-dom";
import ProfilePhotSelector from "../../components/input/ProfilePhotSelector ";

import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPath";
import toast from "react-hot-toast"
import uploadImage from "../../utils/uploadimage"
import { UserContext } from "../../context/UserContext";
const Signup = () => {
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const[profilepic,setProfilePic]=useState("");
   const [errors, setErrors] = useState({
     email: "",
     password: "",
   });
     const {updateUser} =useContext(UserContext);
   const[fullname,setFullname]=useState("");
    const navigate = useNavigate();
   const handleSignup = async (e) => {
     e.preventDefault();
     setErrors({ email: "", password: "" ,fullname:""});
     let profileImageUrl="";
     if(!fullname){
      setErrors({email:"",password:"",fullname:"Name is required"})
      return;
     }
 
     if (!email) {
       setErrors({ email: "Email is required", password: "" });
       return;
     }
 
     if (!validateEmail(email)) {
       setErrors({ email: "Please enter a valid email address", password: "" });
       return;
     }
 
     if (!password) {
       setErrors({ email: "", password: "Password is required" });
       return;
     }
 
     if (password.length < 8) {
       setErrors({
         email: "",
         password: "Password must be at least 8 characters",
         
       });
       return;
     }

       try{

        if(profilepic){
          const imgUploadRes = await uploadImage(profilepic);
          profileImageUrl=imgUploadRes.imageUrl || "";
        }
const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
  fullName: fullname,              // ✅ MATCH backend
  email,
  password,
  profileImageUrl: profileImageUrl // ✅ MATCH backend
});

    const {token,user}=response.data;

    if(token){
      localStorage.setItem("token",token);
      updateUser(user);
      toast.success("Signup Successfully")
      navigate("/dashboard")
    }
  }
catch (error) {
  if (error.response && error.response.data.message) {
    setErrors({
      email: "",
      password: error.response.data.message, // 👈 backend message
    });
  }
}

   };

  return (
  <Authlayout>
    <div className="lg:w-[100%] h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center ">
      <h3 className="text-xl font-semibold text-black">Create Account</h3>
        <p className="text-xs text-slate-700 mt-5 mb-6">Join us today by entering your details below</p>

        <form onSubmit={handleSignup}>

          <ProfilePhotSelector image={profilepic} setImage={setProfilePic}/>



         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  <div>
    <Input
      value={fullname}
      onChange={({ target }) => setFullname(target.value)}
      label="Full name"
      placeholder="john"
      type="text"
    />
    {errors.fullname && (
      <p className="text-red-500 text-sm mt-1">{errors.fullname}</p>
    )}
  </div>

  <div>
    <Input
      value={email}
      onChange={({ target }) => setEmail(target.value)}
      label="Email Address"
      type="text"
      placeholder="john@example.com"
    />
    {errors.email && (
      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
    )}
  </div>
</div>

          <Input
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            label="Password"
            type="password"
            placeholder="Min 8 Character"
          />

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
           <button type="submit" className="btn-primary ">
            SIGN-UP
          </button>

           <p className="mt-5 ">
                      If you have an account go to-!{" "}
                      <Link className="font-medium text-primary underline" to="/login">
                        LOGIN
                      </Link>
                    </p>

        </form>
     
    </div>
  </Authlayout>
  )
}

export default Signup